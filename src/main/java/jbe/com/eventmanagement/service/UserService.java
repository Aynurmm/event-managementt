package jbe.com.eventmanagement.service;

import jakarta.servlet.http.HttpSession;
import jbe.com.eventmanagement.dto.request.LoginRequestDTO;
import jbe.com.eventmanagement.dto.request.RegisterRequestDTO;
import jbe.com.eventmanagement.dto.response.UserResponseDTO;
import jbe.com.eventmanagement.entity.Users;
import jbe.com.eventmanagement.exceptions.DuplicateUserException;
import jbe.com.eventmanagement.exceptions.InvalidCredentialsException;
import jbe.com.eventmanagement.repository.UserRepository;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    final ModelMapper model;
    private final PasswordEncoder passwordEncoder;

    public UserResponseDTO register(RegisterRequestDTO requestDTO) {
        if (userRepository.existsByEmailIgnoreCase(requestDTO.getEmail())) {
            throw new DuplicateUserException("This email is already in use.");
        }

        if (requestDTO.getPhone()!=null&& !requestDTO.getPhone().isEmpty()){
            if (userRepository.existsByPhone(requestDTO.getPhone())){
                throw new DuplicateUserException("This phone number is already in use.");
            }
        }

        Users user = model.map(requestDTO, Users.class);
        user.setPassword(passwordEncoder.encode(requestDTO.getPassword()));
        user.setEnabled(true);
        Users saved = userRepository.save(user);
        return model.map(saved, UserResponseDTO.class);

    }

    public UserResponseDTO login(LoginRequestDTO requestDTO, HttpSession session) {
        Optional<Users> users =userRepository.findByEnabledTrueAndEmailIgnoreCase
                (requestDTO.getEmail());
        if (users.isEmpty()) {
            throw new RuntimeException("Username or password is incorrect.");
        }
        Users user = users.get();
        if (!passwordEncoder.matches(requestDTO.getPassword(), user.getPassword())) {
            throw new InvalidCredentialsException("Username or password is incorrect.");
        }
        UserResponseDTO response = model.map(user, UserResponseDTO.class);
        session.setAttribute("user", response);
        return  response;

    }
    public Map<String, Object> logout(HttpSession session) {
        session.invalidate();
        return Map.of("success", true, "message", "Logged out successfully.");
    }


}
