package com.omguesthouse.backend.controller;

import com.omguesthouse.backend.dto.ApiResponse;
import com.omguesthouse.backend.dto.RoomAvailabilityResponse;
import com.omguesthouse.backend.service.BookingService;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @GetMapping("/availability")
    public ApiResponse<RoomAvailabilityResponse> checkRoomAvailability(
            @RequestParam Long roomCategoryId,
            @RequestParam LocalDate checkInDate,
            @RequestParam LocalDate checkOutDate
    ) {
        return new ApiResponse<>(
                true,
                "Room availability retrieved successfully",
                bookingService.getRoomAvailability(roomCategoryId, checkInDate, checkOutDate)
        );
    }
}