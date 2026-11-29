package com.omguesthouse.backend.controller;

import com.omguesthouse.backend.dto.ApiResponse;
import com.omguesthouse.backend.entity.RoomCategory;
import com.omguesthouse.backend.exception.ResourceNotFoundException;
import com.omguesthouse.backend.service.RoomCategoryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/room-categories")
public class RoomCategoryController {

    private final RoomCategoryService roomCategoryService;

    public RoomCategoryController(RoomCategoryService roomCategoryService) {
        this.roomCategoryService = roomCategoryService;
    }

    @GetMapping
    public ApiResponse<List<RoomCategory>> getAllRoomCategories() {
        return new ApiResponse<>(
                true,
                "Room categories retrieved successfully",
                roomCategoryService.getAllRoomCategories()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<RoomCategory>> getRoomCategoryById(
            @PathVariable Long id
    ) {
        RoomCategory category = roomCategoryService.getRoomCategoryById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Room category not found with id: " + id
                ));

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Room category retrieved successfully",
                        category
                )
        );
    }
}
