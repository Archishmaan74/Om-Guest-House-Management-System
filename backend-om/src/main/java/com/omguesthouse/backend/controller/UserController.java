
package com.omguesthouse.backend.controller;

import com.omguesthouse.backend.dto.ApiResponse;
import com.omguesthouse.backend.dto.ProfileUpdateResponse;
import com.omguesthouse.backend.dto.UpdateUserProfileRequest;
import com.omguesthouse.backend.dto.UserProfileResponse;
import com.omguesthouse.backend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<UserProfileResponse>> getMyProfile(
            Authentication authentication
    ) {
        UserProfileResponse profile =
                userService.getOwnProfile(authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Profile retrieved successfully.",
                        profile
                )
        );
    }

    @PutMapping("/me")
    public ResponseEntity<ApiResponse<ProfileUpdateResponse>> updateMyProfile(
            Authentication authentication,
            @RequestBody UpdateUserProfileRequest request
    ) {
        ProfileUpdateResponse response =
                userService.updateOwnProfile(
                        authentication.getName(),
                        request
                );

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Profile updated successfully.",
                        response
                )
        );
    }

    @DeleteMapping("/me")
    public ResponseEntity<Void> deleteMyAccount(
            Authentication authentication
    ) {
        userService.deleteOwnAccount(authentication.getName());

        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(
            @PathVariable Long id
    ) {
        userService.deleteUser(id);

        return ResponseEntity.noContent().build();
    }
}
