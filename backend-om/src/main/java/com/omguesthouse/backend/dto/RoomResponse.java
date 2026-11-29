package com.omguesthouse.backend.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class RoomResponse {

    private Long id;

    private String roomNumber;

    private String name;

    private Long categoryId;

    private String categoryName;

    private String description;

    private Integer maxOccupancy;

    private boolean airConditioned;

    private String bathroomType;

    private Integer pricePerNight;

    private List<String> amenities;

    private boolean available;

    private List<String> imageUrls;

    public RoomResponse() {
    }
}
