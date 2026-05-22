package jbe.com.eventmanagement.config;

import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.annotation.Configuration;

import java.io.IOException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Configuration
public class SessionFilter implements Filter {

    private static final Logger logger = LoggerFactory.getLogger(SessionFilter.class);

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain filterChain)
            throws IOException, ServletException {

        HttpServletRequest req = (HttpServletRequest) request;
        HttpServletResponse res = (HttpServletResponse) response;
        if ("OPTIONS".equalsIgnoreCase(req.getMethod())) {
            filterChain.doFilter(request, response);
            return;
        }

        String urlPath = req.getRequestURI();
        String[] freeUrls = {"/users/login", "/users/register","/swagger-ui",
                "/swagger-ui.html",
                "/v3/api-docs"};

        boolean isAuth = true;
        for (String freeUrl : freeUrls) {
            if (urlPath.startsWith(freeUrl)) {
                isAuth = false;
                break;
            }
        }

        // Allow public read-only event browsing without login
        if (isAuth && "GET".equalsIgnoreCase(req.getMethod())) {
            if (urlPath.equals("/event") || urlPath.equals("/event/search") || urlPath.equals("/event/upcoming")) {
                isAuth = false;
            }
        }

        String ipAddress = getClientIp(req);
        String userAgent = req.getHeader("User-Agent");
        String method = req.getMethod();
        String query = req.getQueryString();
        String referer = req.getHeader("Referer");

        String time = LocalDateTime.now()
                .format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));

        HttpSession session=(req.getSession(false));
        Object user=(session!=null)?session.getAttribute("user"): null;


        logger.info("""
                ====== REQUEST LOG ======
                Time      : {}
                IP        : {}
                Method    : {}
                URL       : {}
                Query     : {}
                Referer   : {}
                UserAgent : {}
                Session   : {}
                User      : {}
                ==========================
                """,
                time,
                ipAddress,
                method,
                urlPath,
                query,
                referer,
                userAgent,
                (session != null ? session.getId() : "No Session"),
                (user != null ? user : "Anonymous")
        );


        if (isAuth){
            if (user==null){
                logger.warn("Unauthorized access -> IP: {}, URL: {}", ipAddress, urlPath);

                res.setContentType("application/json");
                res.setStatus(HttpServletResponse.SC_UNAUTHORIZED);

                String jsonResponse = """
                {
                  "success": false,
                  "message": "Unauthorized access. Please log in."
                }
                """;

                res.getWriter().write(jsonResponse);
                return;
            }

        }
        filterChain.doFilter(request, response);
    }



    private String getClientIp(HttpServletRequest request) {
        String xfHeader = request.getHeader("X-Forwarded-For");
        if (xfHeader == null || xfHeader.isEmpty()) {
            return request.getRemoteAddr();
        }
        return xfHeader.split(",")[0];
    }


}
