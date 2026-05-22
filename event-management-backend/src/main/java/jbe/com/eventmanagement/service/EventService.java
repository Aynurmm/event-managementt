package jbe.com.eventmanagement.service;

import jakarta.servlet.http.HttpSession;
import jbe.com.eventmanagement.dto.request.EventRequestDto;
import jbe.com.eventmanagement.dto.response.EventResponseDto;
import jbe.com.eventmanagement.dto.response.UserResponseDTO;
import jbe.com.eventmanagement.entity.Events;
import jbe.com.eventmanagement.entity.Users;
import jbe.com.eventmanagement.enums.EventStatus;
import jbe.com.eventmanagement.exceptions.EventNotFoundException;
import jbe.com.eventmanagement.exceptions.UnauthorizedException;
import jbe.com.eventmanagement.exceptions.UserNotFoundException;
import jbe.com.eventmanagement.repository.EventRepository;
import jbe.com.eventmanagement.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PostMapping;

import java.time.LocalDate;
import java.util.List;

@RequiredArgsConstructor
@Service
public class EventService {
    private final EventRepository repository;
    private final UserRepository userRepository;
    private final ModelMapper model;

    public EventResponseDto create(EventRequestDto requestDto, HttpSession session) {
        UserResponseDTO sessionUser = (UserResponseDTO) session.getAttribute("user");
        Users owner = userRepository.findById(sessionUser.getId())
                .orElseThrow(() -> new UserNotFoundException("User not found"));
        Events events = model.map(requestDto, Events.class);
        events.setOwner(owner);
        events.setEventStatus(EventStatus.PUBLISHED);
        Events saved = repository.save(events);
        return toResponseDto(saved);
    }

    public Page<EventResponseDto> getAllPublished(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return repository.findEventsByEventStatus(EventStatus.PUBLISHED, pageable)
                .map(this::toResponseDto);
    }

    public EventResponseDto getById(Long id) {
        Events event = repository.findById(id)
                .orElseThrow(() -> new EventNotFoundException("Event not found"));
        if (event.getEventStatus() == EventStatus.DELETED) {
            throw new EventNotFoundException("Event not found");
        }
        return toResponseDto(event);
    }

    public EventResponseDto update(Long id, EventRequestDto requestDto, HttpSession session) {
        UserResponseDTO sessionUser = (UserResponseDTO) session.getAttribute("user");
        Events event = repository.findById(id)
                .orElseThrow(() -> new EventNotFoundException("Event not found"));

        if (!event.getOwner().getId().equals(sessionUser.getId())) {
            throw new UnauthorizedException("You are not authorized");
        }

        event.setTitle(requestDto.getTitle());
        event.setEventDate(requestDto.getEventDate());
        event.setEventTime(requestDto.getEventTime());
        event.setLocation(requestDto.getLocation());
        event.setDescription(requestDto.getDescription());
        event.setEventCategory(requestDto.getEventCategory());

        Events saved = repository.save(event);
        return toResponseDto(saved);
    }

    public void delete(Long id, HttpSession session) {
        UserResponseDTO sessionUser = (UserResponseDTO) session.getAttribute("user");
        Events event = repository.findById(id)
                .orElseThrow(() -> new EventNotFoundException("Event not found"));

        if (!event.getOwner().getId().equals(sessionUser.getId())) {
            throw new UnauthorizedException("You are not authorized");
        }

        event.setEventStatus(EventStatus.DELETED);
        repository.save(event);
    }

    public Page<EventResponseDto> getJoinedEvents(int page, int size, HttpSession session) {
        UserResponseDTO sessionUser = (UserResponseDTO) session.getAttribute("user");
        Users user = userRepository.findById(sessionUser.getId())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return repository.findByParticipantsContaining(user, pageable)
                .map(this::toResponseDto);
    }

    public EventResponseDto pause(Long id, HttpSession session) {
        return changeStatus(id, EventStatus.PAUSED, session);
    }

    public EventResponseDto archive(Long id, HttpSession session) {
        return changeStatus(id, EventStatus.ARCHIVED, session);
    }

    public Page<EventResponseDto> getArchivedEvents(int page, int size, HttpSession session) {
        UserResponseDTO sessionUser = (UserResponseDTO) session.getAttribute("user");
        Users owner = userRepository.findById(sessionUser.getId())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return repository.findEventsByOwnerAndEventStatus(owner, EventStatus.ARCHIVED, pageable)
                .map(this::toResponseDto);
    }

    public Page<EventResponseDto> getPausedEvents(int page, int size, HttpSession session) {
        UserResponseDTO sessionUser = (UserResponseDTO) session.getAttribute("user");
        Users owner = userRepository.findById(sessionUser.getId())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return repository.findEventsByOwnerAndEventStatus(owner, EventStatus.PAUSED, pageable)
                .map(this::toResponseDto);
    }

    public EventResponseDto publish(Long id, HttpSession session) {
        return changeStatus(id, EventStatus.PUBLISHED, session);
    }

    public Page<EventResponseDto> search(String keyword, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return repository
                .findByTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCaseOrLocationContainingIgnoreCase(
                        keyword, keyword, keyword, pageable)
                .map(this::toResponseDto);
    }


    public Page<EventResponseDto> getMyEvents(int page, int size, HttpSession session) {
        UserResponseDTO sessionUser = (UserResponseDTO) session.getAttribute("user");
        Users owner = userRepository.findById(sessionUser.getId())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return repository.findEventsByOwnerAndEventStatusNot(owner, EventStatus.DELETED, pageable)
                .map(this::toResponseDto);
    }

    private EventResponseDto changeStatus(Long id, EventStatus status, HttpSession session) {
        UserResponseDTO sessionUser = (UserResponseDTO) session.getAttribute("user");
        Events event = repository.findById(id)
                .orElseThrow(() -> new EventNotFoundException("Event not found"));

        if (!event.getOwner().getId().equals(sessionUser.getId())) {
            throw new UnauthorizedException("You are not authorized");
        }

        if (status == EventStatus.PUBLISHED && event.getEventDate().isBefore(LocalDate.now())) {
            throw new RuntimeException("Tarihi geçmiş etkinlik yayımlanamaz.");
        }

        event.setEventStatus(status);
        return toResponseDto(repository.save(event));
    }

    private EventResponseDto toResponseDto(Events event) {
        EventResponseDto dto = model.map(event, EventResponseDto.class);
        dto.setOwnerId(event.getOwner().getId());
        dto.setOwnerFullName(event.getOwner().getFullName());
        dto.setParticipantCount(event.getParticipants().size());
        return dto;
    }

    public List<EventResponseDto> getUpcomingEvents(int days) {
        LocalDate now = LocalDate.now();
        LocalDate until = now.plusDays(days);

        List<Events> events = repository.findByEventStatusAndEventDateBetween(
                EventStatus.PUBLISHED, now, until);

        return events.stream()
                .map(this::toResponseDto)
                .toList();
    }
}
