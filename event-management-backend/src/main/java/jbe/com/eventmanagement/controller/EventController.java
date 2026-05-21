package jbe.com.eventmanagement.controller;

import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import jbe.com.eventmanagement.dto.request.EventRequestDto;
import jbe.com.eventmanagement.dto.response.EventResponseDto;
import jbe.com.eventmanagement.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("event")
public class EventController {
    private final EventService eventService;


    @PostMapping("create")
    public ResponseEntity<EventResponseDto> create(@Valid @RequestBody EventRequestDto requestDto, HttpSession httpSession){
        EventResponseDto responseDto=eventService.create(requestDto,httpSession);
        return  ResponseEntity.status(HttpStatus.CREATED).body(responseDto);

    }

    @GetMapping
    public ResponseEntity<Page<EventResponseDto>> getAllPublished(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(eventService.getAllPublished(page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<EventResponseDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(eventService.getById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<EventResponseDto> update(@PathVariable Long id,
                                                   @Valid @RequestBody EventRequestDto requestDto,
                                                   HttpSession session) {
        return ResponseEntity.ok(eventService.update(id, requestDto, session));
    }



    @GetMapping("/archived-events")
    public ResponseEntity<Page<EventResponseDto>> getArchivedEvents(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            HttpSession session) {
        return ResponseEntity.ok(eventService.getArchivedEvents(page, size, session));
    }
    @GetMapping("/paused-events")
    public ResponseEntity<Page<EventResponseDto>> getPausedEvents(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            HttpSession session) {
        return ResponseEntity.ok(eventService.getPausedEvents(page, size, session));
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> delete(@PathVariable Long id, HttpSession session) {
        eventService.delete(id, session);
        return ResponseEntity.ok(Map.of("success", true, "message", "Event deleted successfully."));
    }
    @PatchMapping("/{id}/publish")
    public ResponseEntity<EventResponseDto> publish(@PathVariable Long id, HttpSession session) {
        return ResponseEntity.ok(eventService.publish(id, session));
    }


    @PatchMapping("/{id}/pause")
    public ResponseEntity<EventResponseDto> pause(@PathVariable Long id, HttpSession session) {
        return ResponseEntity.ok(eventService.pause(id, session));
    }


    @PatchMapping("/{id}/archive")
    public ResponseEntity<EventResponseDto> archive(@PathVariable Long id, HttpSession session) {
        return ResponseEntity.ok(eventService.archive(id, session));
    }

    @GetMapping("/search")
    public ResponseEntity<Page<EventResponseDto>> search(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(eventService.search(keyword, page, size));
    }


    @GetMapping("/my-events")
    public ResponseEntity<Page<EventResponseDto>> getMyEvents(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            HttpSession session) {
        return ResponseEntity.ok(eventService.getMyEvents(page, size, session));
    }

    @GetMapping("/upcoming")
    public ResponseEntity<List<EventResponseDto>> getUpcomingEvents(
            @RequestParam(defaultValue = "7") int days) {
        return ResponseEntity.ok(eventService.getUpcomingEvents(days));
    }
}
