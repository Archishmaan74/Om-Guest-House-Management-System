package com.omguesthouse.backend.repository;

import com.omguesthouse.backend.entity.BookingItem;
import com.omguesthouse.backend.entity.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface BookingItemRepository extends JpaRepository<BookingItem, Long> {
    List<BookingItem> findByBookingId(Long bookingId);

    long countByRoomCategoryIdAndCheckOutDateGreaterThanAndCheckInDateLessThanAndBookingStatus(
            Long roomCategoryId,
            LocalDate checkInDate,
            LocalDate checkOutDate,
            BookingStatus status
    );

    long countByRoomCategoryIdAndCheckOutDateGreaterThanAndCheckInDateLessThanAndBookingStatusAndBookingHoldExpiresAtAfter(
            Long roomCategoryId,
            LocalDate checkInDate,
            LocalDate checkOutDate,
            BookingStatus status,
            LocalDateTime currentDateTime
    );
}
