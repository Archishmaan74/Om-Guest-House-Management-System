package com.omguesthouse.backend.service;

import com.omguesthouse.backend.dto.ProfileUpdateResponse;
import com.omguesthouse.backend.dto.UpdateUserProfileRequest;
import com.omguesthouse.backend.dto.UserProfileResponse;
import com.omguesthouse.backend.entity.User;
import com.omguesthouse.backend.exception.DuplicateResourceException;
import com.omguesthouse.backend.exception.InvalidRequestException;
import com.omguesthouse.backend.exception.ResourceNotFoundException;
import com.omguesthouse.backend.repository.UserRepository;
import com.omguesthouse.backend.security.JwtService;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final JwtService jwtService;

    public UserService(
            UserRepository userRepository,
            JwtService jwtService
    ) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }

    public UserProfileResponse getOwnProfile(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found.")
                );

        return new UserProfileResponse(
                user.getId(),
                user.getName(),
                user.getEmail()
        );
    }

    public ProfileUpdateResponse updateOwnProfile(
            String currentEmail,
            UpdateUserProfileRequest request
    ) {

        if (request.getName() == null || request.getName().isBlank()) {
            throw new InvalidRequestException("Name is required.");
        }

        if (request.getEmail() == null || request.getEmail().isBlank()) {
            throw new InvalidRequestException("Email is required.");
        }

        String updatedName = request.getName().trim();
        String updatedEmail = request.getEmail().trim().toLowerCase();

        if (!updatedEmail.matches("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$")) {
            throw new InvalidRequestException("Please provide a valid email address.");
        }

        User user = userRepository.findByEmail(currentEmail)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found.")
                );

        if (userRepository.existsByEmailAndIdNot(updatedEmail, user.getId())) {
            throw new DuplicateResourceException("Email already exists.");
        }

        user.setName(updatedName);
        user.setEmail(updatedEmail);

        User updatedUser = userRepository.save(user);

        UserDetails userDetails =
                org.springframework.security.core.userdetails.User
                        .withUsername(updatedUser.getEmail())
                        .password(updatedUser.getPassword())
                        .roles(updatedUser.getRole().name())
                        .build();

        String token = jwtService.generateToken(userDetails);

        UserProfileResponse profile = new UserProfileResponse(
                updatedUser.getId(),
                updatedUser.getName(),
                updatedUser.getEmail()
        );

        return new ProfileUpdateResponse(profile, token);
    }

    public void deleteOwnAccount(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found.")
                );

        userRepository.delete(user);
    }

    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}