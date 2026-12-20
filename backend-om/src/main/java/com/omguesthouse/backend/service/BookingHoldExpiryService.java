package com.omguesthouse.backend.service;

import com.omguesthouse.backend.entity.Booking;
import com.omguesthouse.backend.entity.BookingItem;
import com.omguesthouse.backend.entity.BookingItemStatus;
import com.omguesthouse.backend.entity.BookingStatus;
import com.omguesthouse.backend.repository.BookingItemRepository;
import com.omguesthouse.backend.repository.BookingRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BookingHoldExpiryService {

    private final BookingRepository bookingRepository;
    private final BookingItemRepository bookingItemRepository;

    public BookingHoldExpiryService(
            BookingRepository bookingRepository,
            BookingItemRepository bookingItemRepository
    ) {
        this.bookingRepository = bookingRepository;
        this.bookingItemRepository = bookingItemRepository;
    }

    @Scheduled(fixedDelay = 60000)
    @Transactional
    public void expirePendingBookings() {
        List<Booking> expiredBookings = bookingRepository.findByStatusAndHoldExpiresAtBefore(
                BookingStatus.PENDING_PAYMENT, LocalDateTime.now());

        for (Booking booking : expiredBookings) {
            booking.setStatus(BookingStatus.EXPIRED);
            List<BookingItem> items = bookingItemRepository.findByBookingIdOrderByIdAsc(booking.getId());
            for (BookingItem item : items) {
                item.setStatus(BookingItemStatus.EXPIRED);
            }
        }
    }
}
