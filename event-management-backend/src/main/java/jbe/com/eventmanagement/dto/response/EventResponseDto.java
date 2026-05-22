package jbe.com.eventmanagement.dto.response;

import jbe.com.eventmanagement.enums.EventCategory;
import jbe.com.eventmanagement.enums.EventStatus;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Data
public class EventResponseDto {
    private Long id;
    private String title;
    private LocalDate eventDate;
    private LocalTime eventTime;
    private String location;
    private String description;
    private EventCategory eventCategory;
    private EventStatus eventStatus;
    private LocalDateTime createdAt;
    private Long ownerId;
    private String ownerFullName;
    private int participantCount;
}
