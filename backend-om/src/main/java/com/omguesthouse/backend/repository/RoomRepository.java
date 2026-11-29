package com.omguesthouse.backend.repository;

import com.omguesthouse.backend.entity.Room;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {

    @EntityGraph(attributePaths = "roomCategory")
    List<Room> findAllByOrderByRoomNumberAsc();

    @Override
    @EntityGraph(attributePaths = "roomCategory")
    Optional<Room> findById(Long id);
}