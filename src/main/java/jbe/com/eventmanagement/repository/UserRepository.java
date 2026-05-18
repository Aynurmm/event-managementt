package jbe.com.eventmanagement.repository;

import jbe.com.eventmanagement.entity.Users;
import org.h2.engine.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<Users, Long> {
    List<Users> findByEmailEqualsOrPhoneEqualsAllIgnoreCase(String email, String phone);
    Optional<Users> findByEnabledTrueAndEmailIgnoreCaseOrEnabledTrueAndPhoneIgnoreCase(String email, String phone);
}
