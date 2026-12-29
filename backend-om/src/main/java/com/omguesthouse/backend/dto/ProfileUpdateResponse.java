package com.omguesthouse.backend.dto;

public class ProfileUpdateResponse {

    private final UserProfileResponse profile;
    private final String token;

    public ProfileUpdateResponse(UserProfileResponse profile, String token) {
        this.profile = profile;
        this.token = token;
    }

    public UserProfileResponse getProfile() {
        return profile;
    }

    public String getToken() {
        return token;
    }
}