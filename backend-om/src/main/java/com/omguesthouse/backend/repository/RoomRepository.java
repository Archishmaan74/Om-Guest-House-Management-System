package com.omguesthouse.backend.repository;
import com.omguesthouse.backend.entity.Room;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {
 @EntityGraph(attributePaths = "roomCategory")
 List<Room> findAllByOrderByRoomNumberAsc();
}