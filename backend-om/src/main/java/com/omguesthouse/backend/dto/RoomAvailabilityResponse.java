package com.omguesthouse.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class RoomAvailabilityResponse {

    private Long roomCategoryId;
    private long totalRooms;
    private long availableRooms;
    private boolean available;
}