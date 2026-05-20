package jbe.com.eventmanagement.exceptions;

public class EventNotAvailableException extends RuntimeException {
    public EventNotAvailableException(String message) {
        super(message);
    }
}
