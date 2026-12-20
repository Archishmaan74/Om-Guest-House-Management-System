package com.omguesthouse.backend.service;

import com.omguesthouse.backend.dto.BookingResponse;
import com.omguesthouse.backend.dto.CreateBookingRequest;
import com.omguesthouse.backend.entity.*;
import com.omguesthouse.backend.exception.InvalidRequestException;
import com.omguesthouse.backend.exception.ResourceNotFoundException;
import com.omguesthouse.backend.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.*;

@Service
public class BookingService {

    private static final int HOLD_MINUTES = 10;

    private final BookingRepository bookingRepository;
    private final BookingItemRepository bookingItemRepository;
    private final RoomRepository roomRepository;
    private final RoomCategoryRepository roomCategoryRepository;
    private final UserRepository userRepository;

    public BookingService(
            BookingRepository bookingRepository,
            BookingItemRepository bookingItemRepository,
            RoomRepository roomRepository,
            RoomCategoryRepository roomCategoryRepository,
            UserRepository userRepository
    ) {
        this.bookingRepository = bookingRepository;
        this.bookingItemRepository = bookingItemRepository;
        this.roomRepository = roomRepository;
        this.roomCategoryRepository = roomCategoryRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public BookingResponse createBooking(CreateBookingRequest request, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));

        validateItems(request.getItems());

        LocalDateTime now = LocalDateTime.now();
        boolean payAtProperty = request.getPaymentMethod() == PaymentMethod.PAY_AT_PROPERTY;
        BookingStatus bookingStatus = payAtProperty
                ? BookingStatus.CONFIRMED : BookingStatus.PENDING_PAYMENT;

        Map<Long, List<Room>> lockedRooms = new HashMap<>();
        Map<Long, List<CreateBookingRequest.BookingItemRequest>> requestedItems = new HashMap<>();

        for (CreateBookingRequest.BookingItemRequest item : request.getItems()) {
            Long categoryId = item.getRoomCategoryId();
            if (!lockedRooms.containsKey(categoryId)) {
                lockedRooms.put(categoryId, roomRepository.findByRoomCategory_IdAndAvailableTrueOrderByIdAsc(categoryId));
            }
            requestedItems.computeIfAbsent(categoryId, ignored -> new ArrayList<>()).add(item);
        }

        for (Map.Entry<Long, List<CreateBookingRequest.BookingItemRequest>> entry : requestedItems.entrySet()) {
            List<Room> availableRooms = lockedRooms.get(entry.getKey());
            List<CreateBookingRequest.BookingItemRequest> categoryItems = entry.getValue();

            for (CreateBookingRequest.BookingItemRequest item : categoryItems) {
                RoomCategory category = roomCategoryRepository.findById(item.getRoomCategoryId())
                        .orElseThrow(() -> new ResourceNotFoundException(
                                "Room category not found: " + item.getRoomCategoryId()));

                if (category.getMaxOccupancy() == null || item.getNumberOfGuests() > category.getMaxOccupancy()) {
                    throw new InvalidRequestException(
                            "Guest count exceeds the maximum occupancy for " + category.getName() + ".");
                }

                long confirmedReservations =
                        bookingItemRepository.countByRoomCategory_IdAndStatusAndCheckInDateBeforeAndCheckOutDateAfterAndBooking_Status(
                                category.getId(), BookingItemStatus.CONFIRMED,
                                item.getCheckOutDate(), item.getCheckInDate(), BookingStatus.CONFIRMED);

                long activeHolds =
                        bookingItemRepository.countByRoomCategory_IdAndStatusAndCheckInDateBeforeAndCheckOutDateAfterAndBooking_StatusAndBooking_HoldExpiresAtAfter(
                                category.getId(), BookingItemStatus.PENDING_PAYMENT,
                                item.getCheckOutDate(), item.getCheckInDate(),
                                BookingStatus.PENDING_PAYMENT, now);

                long alreadyReserved = confirmedReservations + activeHolds;

                long inRequest = categoryItems.stream()
                        .filter(other -> overlaps(item, other))
                        .count() - 1;

                if (availableRooms.size() - alreadyReserved - inRequest < 1) {
                    throw new InvalidRequestException(
                            "Not enough rooms available in category " + category.getName()
                                    + " for the requested dates.");
                }
            }
        }

        Booking booking = new Booking();
        booking.setBookingReference("OM-" + UUID.randomUUID().toString().replace("-", "").substring(0, 20).toUpperCase());
        booking.setUser(user);
        booking.setContactName(request.getContactName().trim());
        booking.setContactEmail(request.getContactEmail().trim());
        booking.setContactPhone(request.getContactPhone().trim());
        booking.setStatus(bookingStatus);
        booking.setHoldExpiresAt(payAtProperty ? null : now.plusMinutes(HOLD_MINUTES));
        booking = bookingRepository.save(booking);

        for (CreateBookingRequest.BookingItemRequest item : request.getItems()) {
            RoomCategory category = roomCategoryRepository.findById(item.getRoomCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Room category not found: " + item.getRoomCategoryId()));

            if (category.getPricePerNight() == null || category.getPricePerNight() < 0) {
                throw new InvalidRequestException("Room category price is not configured.");
            }

            BigDecimal nightlyPrice = BigDecimal.valueOf(category.getPricePerNight());
            long nights = ChronoUnit.DAYS.between(item.getCheckInDate(), item.getCheckOutDate());

            BookingItem bookingItem = new BookingItem();
            bookingItem.setBooking(booking);
            bookingItem.setRoomCategory(category);
            bookingItem.setCheckInDate(item.getCheckInDate());
            bookingItem.setCheckOutDate(item.getCheckOutDate());
            bookingItem.setNumberOfGuests(item.getNumberOfGuests());
            bookingItem.setNightlyPrice(nightlyPrice);
            bookingItem.setTotalAmount(nightlyPrice.multiply(BigDecimal.valueOf(nights)));
            bookingItem.setStatus(payAtProperty
                    ? BookingItemStatus.CONFIRMED : BookingItemStatus.PENDING_PAYMENT);
            bookingItem.setPaymentStatus(BookingItemPaymentStatus.UNPAID);
            bookingItemRepository.save(bookingItem);
        }

        return getResponse(booking, bookingItemRepository.findByBookingIdOrderByIdAsc(booking.getId()));
    }

    @Transactional(readOnly = true)
    public BookingResponse getBooking(Long id, String email) {
        Booking booking = bookingRepository.findByIdAndUserEmail(id, email)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found."));
        return getResponse(booking, bookingItemRepository.findItemsForBooking(id));
    }

    @Transactional(readOnly = true)
    public List<BookingResponse> getMyBookings(String email) {
        return bookingRepository.findByUserEmailOrderByCreatedAtDesc(email).stream()
                .map(booking -> getResponse(
                        booking, bookingItemRepository.findItemsForBooking(booking.getId())))
                .toList();
    }

    private void validateItems(List<CreateBookingRequest.BookingItemRequest> items) {
        LocalDate today = LocalDate.now();
        for (CreateBookingRequest.BookingItemRequest item : items) {
            if (item.getCheckInDate() == null || item.getCheckOutDate() == null
                    || item.getCheckInDate().isBefore(today)
                    || !item.getCheckOutDate().isAfter(item.getCheckInDate())) {
                throw new InvalidRequestException("Check-in cannot be in the past and check-out must be after check-in.");
            }
            if (item.getNumberOfGuests() == null || item.getNumberOfGuests() < 1) {
                throw new InvalidRequestException("Each room must have at least one guest.");
            }
            if (item.getRoomCategoryId() == null) {
                throw new InvalidRequestException("Room category is required.");
            }
        }
    }

    private boolean overlaps(CreateBookingRequest.BookingItemRequest first,
                             CreateBookingRequest.BookingItemRequest second) {
        return first.getCheckInDate().isBefore(second.getCheckOutDate())
                && first.getCheckOutDate().isAfter(second.getCheckInDate());
    }

    private BookingResponse getResponse(Booking booking, List<BookingItem> items) {
        List<BookingResponse.Item> itemResponses = items.stream()
                .map(item -> new BookingResponse.Item(
                        item.getId(),
                        item.getRoomCategory().getId(),
                        item.getRoomCategory().getName(),
                        item.getCheckInDate(),
                        item.getCheckOutDate(),
                        item.getNumberOfGuests(),
                        item.getNightlyPrice(),
                        item.getTotalAmount(),
                        item.getStatus(),
                        item.getPaymentStatus()))
                .toList();

        return new BookingResponse(
                booking.getId(), booking.getBookingReference(), booking.getStatus(),
                booking.getContactName(), booking.getContactEmail(), booking.getContactPhone(),
                booking.getHoldExpiresAt(), booking.getCreatedAt(), itemResponses);
    }
}
