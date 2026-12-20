package com.omguesthouse.backend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
@Entity
@Table(name = "booking_items", indexes = {
        @Index(name = "idx_booking_item_dates", columnList = "check_in_date, check_out_date"),
        @Index(name = "idx_booking_item_category", columnList = "room_category_id")
})
public class BookingItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "booking_id", nullable = false)
    private Booking booking;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "room_category_id", nullable = false)
    private RoomCategory roomCategory;
    @Column(name = "check_in_date", nullable = false)
    private LocalDate checkInDate;
    @Column(name = "check_out_date", nullable = false)
    private LocalDate checkOutDate;
    @Column(nullable = false)
    private Integer numberOfGuests;
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal nightlyPrice;
    @Column(nullable = false)
    private Integer numberOfNights;
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal totalAmount;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private BookingItemStatus status;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private BookingItemPaymentStatus paymentStatus;
    public BookingItem() {}
}
