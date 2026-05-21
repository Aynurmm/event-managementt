package jbe.com.eventmanagement.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jbe.com.eventmanagement.enums.EventCategory;
import jbe.com.eventmanagement.enums.EventStatus;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@Data
@Entity
public class Events {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank(message = "Title is required")
    private String title;
    private LocalDate eventDate;
    private LocalTime eventTime;
    @NotBlank(message = "Description is required")
    private String description;
    private String location;
    @Enumerated(EnumType.STRING)
    private EventCategory eventCategory;
    @Enumerated(EnumType.STRING)
    private EventStatus eventStatus=EventStatus.PUBLISHED;
    private LocalDateTime createdAt=LocalDateTime.now();
    @ManyToOne
    @JoinColumn(name = "owner_id")
    private Users owner;
    @ManyToMany
    @JoinTable(
            name = "event_participants",
            joinColumns = @JoinColumn(name = "event_id"),
            inverseJoinColumns = @JoinColumn(name = "user_id")
    )
    private List<Users> participants = new ArrayList<>();

}
