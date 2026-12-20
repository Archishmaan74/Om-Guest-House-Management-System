package com.omguesthouse.backend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalDateTime;

@Getter
@Setter
@Entity
@Table(name = "room_assignments", indexes = {
        @Index(name = "idx_room_assignment_room", columnList = "room_id"),
        @Index(name = "idx_room_assignment_item", columnList = "booking_item_id")
})
public class RoomAssignment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "booking_item_id", nullable = false)
    private BookingItem bookingItem;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "room_id", nullable = false)
    private Room room;
    @Column(nullable = false)
    private LocalDateTime assignedAt;
    private LocalDateTime releasedAt;
    public RoomAssignment() {}
}
