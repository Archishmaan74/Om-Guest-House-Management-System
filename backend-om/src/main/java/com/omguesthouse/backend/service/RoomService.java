package com.omguesthouse.backend.service;

import com.omguesthouse.backend.dto.RoomResponse;
import com.omguesthouse.backend.entity.Media;
import com.omguesthouse.backend.entity.Room;
import com.omguesthouse.backend.exception.ResourceNotFoundException;
import com.omguesthouse.backend.repository.MediaRepository;
import com.omguesthouse.backend.repository.RoomRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class RoomService {

    private static final String ROOM_MEDIA_RESOURCE_TYPE = "ROOM";

    private final RoomRepository roomRepository;
    private final MediaRepository mediaRepository;

    public RoomService(
            RoomRepository roomRepository,
            MediaRepository mediaRepository
    ) {
        this.roomRepository = roomRepository;
        this.mediaRepository = mediaRepository;
    }

    @Transactional(readOnly = true)
    public List<RoomResponse> getAllRooms() {
        List<Room> rooms = roomRepository.findAllByOrderByRoomNumberAsc();

        if (rooms.isEmpty()) {
            return List.of();
        }

        List<String> roomIds = rooms.stream()
                .map(room -> room.getId().toString())
                .toList();

        Map<String, List<String>> imageUrlsByRoomId = mediaRepository
                .findByResourceTypeAndResourceIdIn(
                        ROOM_MEDIA_RESOURCE_TYPE,
                        roomIds
                )
                .stream()
                .collect(Collectors.groupingBy(
                        Media::getResourceId,
                        Collectors.mapping(Media::getSecureUrl, Collectors.toList())
                ));

        return rooms.stream()
                .map(room -> toRoomResponse(
                        room,
                        imageUrlsByRoomId.getOrDefault(
                                room.getId().toString(),
                                List.of()
                        )
                ))
                .toList();
    }

    @Transactional(readOnly = true)
    public RoomResponse getRoomById(Long id) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Room not found with id: " + id
                ));

        List<String> imageUrls = mediaRepository
                .findByResourceTypeAndResourceId(
                        ROOM_MEDIA_RESOURCE_TYPE,
                        id.toString()
                )
                .stream()
                .map(Media::getSecureUrl)
                .toList();

        return toRoomResponse(room, imageUrls);
    }

    private RoomResponse toRoomResponse(Room room, List<String> imageUrls) {
        RoomResponse response = new RoomResponse();
        response.setId(room.getId());
        response.setRoomNumber(room.getRoomNumber());
        response.setName(room.getName());
        response.setCategoryId(room.getRoomCategory().getId());
        response.setCategoryName(room.getRoomCategory().getName());
        response.setDescription(room.getRoomCategory().getDescription());
        response.setMaxOccupancy(room.getRoomCategory().getMaxOccupancy());
        response.setAirConditioned(room.getRoomCategory().isAirConditioned());
        response.setBathroomType(room.getRoomCategory().getBathroomType());
        response.setPricePerNight(room.getRoomCategory().getPricePerNight());
        response.setAmenities(List.copyOf(room.getAmenities()));
        response.setAvailable(room.isAvailable());
        response.setImageUrls(imageUrls);
        return response;
    }
}