package com.omguesthouse.backend.repository;

import com.omguesthouse.backend.entity.BookingItem;
import com.omguesthouse.backend.entity.BookingItemStatus;
import com.omguesthouse.backend.entity.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface BookingItemRepository extends JpaRepository<BookingItem, Long> {
    List<BookingItem> findByBookingId(Long bookingId);

    @Query("""
            SELECT COUNT(item) FROM BookingItem item
            WHERE item.roomCategory.id = :categoryId
              AND item.status IN :itemStatuses
              AND item.checkInDate < :checkOut
              AND item.checkOutDate > :checkIn
              AND (
                    item.booking.status = :confirmed
                    OR (item.booking.status = :pending AND item.booking.holdExpiresAt > :now)
              )
            """)
    long countOverlappingReservations(
            @Param("categoryId") Long categoryId,
            @Param("checkIn") LocalDate checkIn,
            @Param("checkOut") LocalDate checkOut,
            @Param("now") LocalDateTime now,
            @Param("itemStatuses") List<BookingItemStatus> itemStatuses,
            @Param("confirmed") BookingStatus confirmed,
            @Param("pending") BookingStatus pending
    );

    @Query("SELECT item FROM BookingItem item WHERE item.booking.id = :bookingId ORDER BY item.id")
    List<BookingItem> findItemsForBooking(@Param("bookingId") Long bookingId);
}
