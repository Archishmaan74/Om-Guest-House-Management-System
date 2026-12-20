package com.omguesthouse.backend.controller;

import com.omguesthouse.backend.dto.ApiResponse;
import com.omguesthouse.backend.dto.BookingResponse;
import com.omguesthouse.backend.dto.CreateBookingRequest;
import com.omguesthouse.backend.service.BookingService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<BookingResponse> createBooking(
            @Valid @RequestBody CreateBookingRequest request,
            Authentication authentication
    ) {
        return new ApiResponse<>(true, "Booking created successfully.",
                bookingService.createBooking(request, authentication.getName()));
    }

    @GetMapping("/{id}")
    public ApiResponse<BookingResponse> getBooking(
            @PathVariable Long id,
            Authentication authentication
    ) {
        return new ApiResponse<>(true, "Booking retrieved successfully.",
                bookingService.getBooking(id, authentication.getName()));
    }

    @GetMapping("/my")
    public ApiResponse<List<BookingResponse>> getMyBookings(Authentication authentication) {
        return new ApiResponse<>(true, "Booking history retrieved successfully.",
                bookingService.getMyBookings(authentication.getName()));
    }
}
