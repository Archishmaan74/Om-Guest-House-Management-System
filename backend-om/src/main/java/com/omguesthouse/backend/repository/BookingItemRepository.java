package com.omguesthouse.backend.repository;

import com.omguesthouse.backend.entity.BookingItem;
import com.omguesthouse.backend.entity.BookingItemStatus;
import com.omguesthouse.backend.entity.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface BookingItemRepository extends JpaRepository<BookingItem, Long> {

    List<BookingItem> findByBookingIdOrderByIdAsc(Long bookingId);

    long countByRoomCategory_IdAndStatusAndCheckInDateBeforeAndCheckOutDateAfterAndBooking_Status(
            Long categoryId,
            BookingItemStatus itemStatus,
            LocalDate checkOut,
            LocalDate checkIn,
            BookingStatus bookingStatus
    );

    long countByRoomCategory_IdAndStatusAndCheckInDateBeforeAndCheckOutDateAfterAndBooking_StatusAndBooking_HoldExpiresAtAfter(
            Long categoryId,
            BookingItemStatus itemStatus,
            LocalDate checkOut,
            LocalDate checkIn,
            BookingStatus bookingStatus,
            LocalDateTime now
    );
}
