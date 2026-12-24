package com.omguesthouse.backend.repository;

import com.omguesthouse.backend.entity.RoomAssignment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface RoomAssignmentRepository extends JpaRepository<RoomAssignment, Long> {
    List<RoomAssignment> findByBookingItemId(Long bookingItemId);
    List<RoomAssignment> findByRoomIdAndReleasedAtIsNull(Long roomId);
}
