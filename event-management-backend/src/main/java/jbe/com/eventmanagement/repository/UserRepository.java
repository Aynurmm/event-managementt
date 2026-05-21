package jbe.com.eventmanagement.repository;

import jbe.com.eventmanagement.entity.Users;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<Users, Long> {
    boolean existsByEmailIgnoreCase(String email);
    Optional<Users> findByEnabledTrueAndEmailIgnoreCase(String email);
    boolean existsByPhone(String phone);
}
