package com.omguesthouse.backend.controller;
import com.omguesthouse.backend.dto.ApiResponse;
import com.omguesthouse.backend.dto.RoomResponse;
import com.omguesthouse.backend.service.RoomService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/rooms")
public class RoomController {
 private final RoomService roomService;
 public RoomController(RoomService roomService) { this.roomService = roomService; }
 @GetMapping
 public ApiResponse<List<RoomResponse>> getAllRooms() {
  return new ApiResponse<>(true, "Rooms retrieved successfully", roomService.getAllRooms());
 }
}