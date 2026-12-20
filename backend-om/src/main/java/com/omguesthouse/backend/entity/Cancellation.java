package com.omguesthouse.backend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;

@Getter
@Setter
@Entity
@Table(name = "cancellations")
public class Cancellation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "booking_item_id", nullable = false)
    private BookingItem bookingItem;
    private String reason;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CancellationStatus status;
    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime cancelledAt;
    public Cancellation() {}
}
