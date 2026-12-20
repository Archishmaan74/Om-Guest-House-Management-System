package com.omguesthouse.backend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;

@Getter
@Setter
@Entity
@Table(name = "payment_allocations", uniqueConstraints = @UniqueConstraint(
        name = "uk_payment_allocation_item", columnNames = {"payment_id", "booking_item_id"}))
public class PaymentAllocation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "payment_id", nullable = false)
    private Payment payment;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "booking_item_id", nullable = false)
    private BookingItem bookingItem;
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal allocatedAmount;
    public PaymentAllocation() {}
}
