package jbe.com.eventmanagement.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class RegisterRequestDTO{
    @NotBlank(message = "Full name is required")
    @Size(min = 2, max = 50)
    private String fullName;
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;
    private String phone;
    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password min 6 characters")
    private String password ;
}
