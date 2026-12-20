package com.omguesthouse.backend.repository;

import com.omguesthouse.backend.entity.Booking;
import com.omguesthouse.backend.entity.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    Optional<Booking> findByBookingReference(String bookingReference);

    Optional<Booking> findByIdAndUserEmail(Long id, String email);

    List<Booking> findByUserEmailOrderByCreatedAtDesc(String email);

    List<Booking> findByStatusAndHoldExpiresAtBefore(BookingStatus status, LocalDateTime now);
}
