package com.omguesthouse.backend.repository;

import com.omguesthouse.backend.entity.Room;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {

    @Override
    @EntityGraph(attributePaths = {"roomCategory", "amenities"})
    List<Room> findAll();

    @Override
    @EntityGraph(attributePaths = {"roomCategory", "amenities"})
    Optional<Room> findById(Long id);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    List<Room> findByRoomCategory_IdAndAvailableTrueOrderByIdAsc(Long roomCategoryId);
}
