package jbe.com.eventmanagement.repository;

import jbe.com.eventmanagement.entity.Events;
import jbe.com.eventmanagement.entity.Users;
import jbe.com.eventmanagement.enums.EventStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.SearchResults;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;


import java.time.LocalDate;
import java.util.List;


public interface EventRepository extends JpaRepository<Events, Long> {
    Page<Events> findEventsByEventStatus(EventStatus eventStatus, Pageable pageable);
    Page<Events> findByTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCaseOrLocationContainingIgnoreCase(
            String title, String description, String location, Pageable pageable);
    Page<Events> findEventsByOwner(Users owner, Pageable pageable);
    Page<Events> findByParticipantsContaining(Users user, Pageable pageable);


    Page<Events> findEventsByOwnerAndEventStatus(Users owner, EventStatus status, Pageable pageable);
    List<Events> findByEventStatusAndEventDateBefore(EventStatus status, LocalDate date);
    Page<Events> findEventsByOwnerAndEventStatusNot(Users owner, EventStatus status, Pageable pageable);
    @Query("SELECT u FROM Events e JOIN e.participants u WHERE e.id = :eventId")
    Page<Users> findParticipantsByEventId(@Param("eventId") Long eventId, Pageable pageable);

    List<Events> findByEventStatusAndEventDateBetween(
            EventStatus status, LocalDate start, LocalDate end);
}
