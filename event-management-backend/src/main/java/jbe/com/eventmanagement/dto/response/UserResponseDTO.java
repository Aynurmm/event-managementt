package jbe.com.eventmanagement.dto.response;

import lombok.Data;

import java.time.LocalDateTime;
@Data
public class UserResponseDTO {
    private Long id;
    private String fullName;
    private String email;
    private String phone;
    private LocalDateTime createdAt;
}
