package jbe.com.eventmanagement.repository;

import jbe.com.eventmanagement.entity.Events;
import jbe.com.eventmanagement.entity.Users;
import jbe.com.eventmanagement.enums.EventStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;


import java.util.List;


public interface EventRepository extends JpaRepository<Events, Long> {
    Page<Events> findEventsByEventStatus(EventStatus eventStatus, Pageable pageable);
    Page<Events> findByTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCaseOrLocationContainingIgnoreCase(
            String title, String description, String location, Pageable pageable);
    List<Events> findEventsByOwner(Users users);
    List<Events>findByParticipantsContaining(Users users);
}
