    package jbe.com.eventmanagement.dto.request;

    import jakarta.validation.constraints.Future;
    import jakarta.validation.constraints.NotBlank;
    import jakarta.validation.constraints.NotNull;
    import jbe.com.eventmanagement.enums.EventCategory;
    import jbe.com.eventmanagement.enums.EventStatus;
    import lombok.Data;

    import java.time.LocalDate;
    import java.time.LocalTime;

    @Data
    public class EventRequestDto {
        @NotBlank(message = "Title is required")
        private String title;
        private String description;
        @NotNull(message = "Category is required")
        private EventCategory eventCategory;
        @NotBlank(message = "Location is required")
        private String location;
        @NotNull(message = "Event date is required")
        @Future(message = "Event date must be in the future")
        private LocalDate eventDate;
        @NotNull(message = "Event date is required")
        private LocalTime eventTime;


    }
