package jbe.com.eventmanagement.entity;


import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Data
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(length = 100, nullable = false)
    @NotBlank(message = "Full name is required")
    private String fullName;
    @NotBlank(message = "Email is required")
    @Column(unique = true, length = 100)
    private String email;
    @Size(min = 6, max = 100)
    @NotBlank(message = "Password is required")
    private String password;
    @Pattern(regexp = "^[0-9]{10,15}$")
    private String phone;
    private Boolean enabled;
    private LocalDateTime createdAt = LocalDateTime.now();


}
