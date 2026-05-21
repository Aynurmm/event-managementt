package jbe.com.eventmanagement.controller;

import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import jbe.com.eventmanagement.dto.request.LoginRequestDTO;
import jbe.com.eventmanagement.dto.request.RegisterRequestDTO;
import jbe.com.eventmanagement.dto.response.UserResponseDTO;
import jbe.com.eventmanagement.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("users")
public class UserController {
    private final UserService userService;

    @PostMapping("register")
    public ResponseEntity<UserResponseDTO> register(@Valid @RequestBody RegisterRequestDTO requestDTO) {
        UserResponseDTO responseDTO=userService.register(requestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(responseDTO);
    }

    @PostMapping("login")
    public ResponseEntity<UserResponseDTO>login(@Valid @RequestBody LoginRequestDTO requestDTO,HttpSession session){
        UserResponseDTO userResponseDTO=userService.login(requestDTO,session);
        return ResponseEntity.ok(userResponseDTO);
    }

    @PostMapping("logout")
    public ResponseEntity<Map<String, Object>> logout(HttpSession session) {
        return ResponseEntity.ok(userService.logout(session));
    }

    @GetMapping("control")
    public void control(){}

}
