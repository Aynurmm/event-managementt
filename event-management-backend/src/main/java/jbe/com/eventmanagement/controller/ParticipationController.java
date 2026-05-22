package jbe.com.eventmanagement.controller;

import jakarta.servlet.http.HttpSession;
import jbe.com.eventmanagement.dto.response.EventResponseDto;
import jbe.com.eventmanagement.dto.response.ParticipantResponseDTO;
import jbe.com.eventmanagement.service.EventService;
import jbe.com.eventmanagement.service.ParticipationService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequiredArgsConstructor
public class ParticipationController {
    private final ParticipationService participationService;
    private final EventService eventService;

    @PostMapping("/{eventId}/join")
    public ResponseEntity<Map<String, Object>> join(@PathVariable Long eventId,
                                                    HttpSession session) {
        return ResponseEntity.ok(participationService.join(eventId, session));
    }


    @DeleteMapping("/{eventId}/leave")
    public ResponseEntity<Map<String, Object>> leave(@PathVariable Long eventId,
                                                     HttpSession session) {
        return ResponseEntity.ok(participationService.leave(eventId, session));
    }


    @GetMapping("/{eventId}/participants")
    public ResponseEntity<Page<ParticipantResponseDTO>> getParticipants(
            @PathVariable Long eventId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            HttpSession session) {
        return ResponseEntity.ok(participationService.getParticipants(eventId, page, size, session));
    }

    @GetMapping("/{eventId}/is-joined")
    public ResponseEntity<Map<String, Object>> isJoined(@PathVariable Long eventId, HttpSession session) {
        return ResponseEntity.ok(participationService.isJoined(eventId, session));
    }

    @GetMapping("/joined-events")
    public ResponseEntity<Page<EventResponseDto>> getJoinedEvents(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            HttpSession session) {
        return ResponseEntity.ok(eventService.getJoinedEvents(page, size, session));
    }
}
