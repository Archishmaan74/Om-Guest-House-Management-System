package com.omguesthouse.backend.dto;

import com.omguesthouse.backend.entity.BookingItemPaymentStatus;
import com.omguesthouse.backend.entity.BookingItemStatus;
import com.omguesthouse.backend.entity.BookingStatus;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@AllArgsConstructor
public class BookingResponse {
    private Long id;
    private String bookingReference;
    private BookingStatus status;
    private String contactName;
    private String contactEmail;
    private String contactPhone;
    private LocalDateTime holdExpiresAt;
    private LocalDateTime createdAt;
    private List<Item> items;

    @Getter
    @AllArgsConstructor
    public static class Item {
        private Long id;
        private Long roomCategoryId;
        private String roomCategoryName;
        private LocalDate checkInDate;
        private LocalDate checkOutDate;
        private Integer numberOfGuests;
        private BigDecimal nightlyPrice;
        private BigDecimal totalAmount;
        private BookingItemStatus status;
        private BookingItemPaymentStatus paymentStatus;
    }
}
