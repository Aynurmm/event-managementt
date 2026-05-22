package jbe.com.eventmanagement.service;

import jakarta.servlet.http.HttpSession;
import jbe.com.eventmanagement.dto.response.ParticipantResponseDTO;
import jbe.com.eventmanagement.dto.response.UserResponseDTO;
import jbe.com.eventmanagement.entity.Events;
import jbe.com.eventmanagement.entity.Users;
import jbe.com.eventmanagement.enums.EventStatus;
import jbe.com.eventmanagement.exceptions.*;
import jbe.com.eventmanagement.repository.EventRepository;
import jbe.com.eventmanagement.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ParticipationService {
    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final ModelMapper model;

    public Map<String, Object> join(Long eventId, HttpSession session) {
        UserResponseDTO sessionUser = (UserResponseDTO) session.getAttribute("user");
        Users user = userRepository.findById(sessionUser.getId())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        Events event = eventRepository.findById(eventId)
                .orElseThrow(() -> new EventNotFoundException("Event not found"));

        if (event.getEventStatus() != EventStatus.PUBLISHED) {
            throw new EventNotAvailableException("Event is not available.");
        }

        if (event.getOwner().getId().equals(user.getId())) {
            throw new UnauthorizedException("You cannot join your own event.");
        }

        if (event.getParticipants().contains(user)) {
            throw new AlreadyJoinedException("You have already joined this event.");
        }

        event.getParticipants().add(user);
        eventRepository.save(event);

        return Map.of("success", true, "message", "Successfully joined the event.");
    }

    public Map<String, Object> leave(Long eventId, HttpSession session) {
        UserResponseDTO sessionUser = (UserResponseDTO) session.getAttribute("user");
        Users user = userRepository.findById(sessionUser.getId())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        Events event = eventRepository.findById(eventId)
                .orElseThrow(() -> new EventNotFoundException("Event not found"));


        if (!event.getParticipants().contains(user)) {
            throw new EventNotAvailableException("You are not a participant of this event.");
        }

        event.getParticipants().remove(user);
        eventRepository.save(event);

        return Map.of("success", true, "message", "Successfully left the event.");
    }

    public Map<String, Object> isJoined(Long eventId, HttpSession session) {
        UserResponseDTO sessionUser = (UserResponseDTO) session.getAttribute("user");
        Users user = userRepository.findById(sessionUser.getId())
                .orElseThrow(() -> new UserNotFoundException("User not found"));
        Events event = eventRepository.findById(eventId)
                .orElseThrow(() -> new EventNotFoundException("Event not found"));
        return Map.of("joined", event.getParticipants().contains(user));
    }

    public Page<ParticipantResponseDTO> getParticipants(Long eventId, int page, int size, HttpSession session) {
        UserResponseDTO sessionUser = (UserResponseDTO) session.getAttribute("user");
        Events event = eventRepository.findById(eventId)
                .orElseThrow(() -> new EventNotFoundException("Event not found"));

        if (!event.getOwner().getId().equals(sessionUser.getId())) {
            throw new UnauthorizedException("You are not authorized to view participants.");
        }

        Pageable pageable = PageRequest.of(page, size);
        return eventRepository.findParticipantsByEventId(eventId, pageable)
                .map(u -> model.map(u, ParticipantResponseDTO.class));
    }

}
