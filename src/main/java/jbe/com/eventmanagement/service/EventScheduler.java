package jbe.com.eventmanagement.service;

import jbe.com.eventmanagement.entity.Events;
import jbe.com.eventmanagement.enums.EventStatus;
import jbe.com.eventmanagement.repository.EventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;

@Component
@RequiredArgsConstructor
public class EventScheduler {
    private final EventRepository eventRepository;

    // Her gece 00:00'da çalışır
    @Scheduled(cron = "0 0 0 * * *")
    public void archiveExpiredEvents() {
        List<Events> events = eventRepository
                .findByEventStatusAndEventDateBefore(EventStatus.PUBLISHED, LocalDate.now());
        events.forEach(event -> event.setEventStatus(EventStatus.ARCHIVED));
        eventRepository.saveAll(events);
    }
}
