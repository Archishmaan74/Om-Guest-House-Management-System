package com.omguesthouse.backend.service;

import com.omguesthouse.backend.dto.RoomAvailabilityResponse;
import com.omguesthouse.backend.entity.BookingStatus;
import com.omguesthouse.backend.exception.BadRequestException;
import com.omguesthouse.backend.repository.BookingItemRepository;
import com.omguesthouse.backend.repository.RoomRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Service
public class BookingService {

    private final BookingItemRepository bookingItemRepository;
    private final RoomRepository roomRepository;

    public BookingService(BookingItemRepository bookingItemRepository, RoomRepository roomRepository) {
        this.bookingItemRepository = bookingItemRepository;
        this.roomRepository = roomRepository;
    }

    public RoomAvailabilityResponse getRoomAvailability(Long roomCategoryId, LocalDate checkInDate, LocalDate checkOutDate) {

        if (roomCategoryId == null || roomCategoryId <= 0) {
            throw new BadRequestException("Invalid room category ID.");
        }

        if (checkInDate == null || checkOutDate == null) {
            throw new BadRequestException("Check-in and check-out dates are required.");
        }

        if (!checkInDate.isBefore(checkOutDate)) {
            throw new BadRequestException("Check-in date must be before check-out date.");
        }

        if (checkInDate.isBefore(LocalDate.now())) {
            throw new BadRequestException("Check-in date cannot be in the past.");
        }

        long totalRooms = roomRepository.countByRoomCategoryIdAndAvailableTrue(roomCategoryId);

        long confirmedBookings = bookingItemRepository
                .countByRoomCategoryIdAndCheckOutDateGreaterThanAndCheckInDateLessThanAndBookingStatus(
                        roomCategoryId, checkInDate, checkOutDate, BookingStatus.CONFIRMED
                );

        long activePaymentHolds = bookingItemRepository
                .countByRoomCategoryIdAndCheckOutDateGreaterThanAndCheckInDateLessThanAndBookingStatusAndBookingHoldExpiresAtAfter(
                        roomCategoryId, checkInDate, checkOutDate, BookingStatus.PENDING_PAYMENT, LocalDateTime.now()
                );

        long availableRooms = totalRooms - confirmedBookings - activePaymentHolds;

        availableRooms = Math.max(0, availableRooms);

        return new RoomAvailabilityResponse(
                roomCategoryId,
                totalRooms,
                availableRooms,
                availableRooms > 0
        );
    }
}