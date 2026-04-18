package com.example.hotel.payload.request;
import lombok.Data;
import java.time.LocalDate;
@Data
public class BookingRequest {
    private Long roomId;
    private LocalDate checkInDate;
    private LocalDate checkOutDate;
}
