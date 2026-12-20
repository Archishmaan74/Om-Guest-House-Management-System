package com.omguesthouse.backend.dto;

import com.omguesthouse.backend.entity.PaymentMethod;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
public class CreateBookingRequest {
    @NotBlank
    private String contactName;

    @NotBlank
    @Email
    private String contactEmail;

    @NotBlank
    private String contactPhone;

    @NotNull
    private PaymentMethod paymentMethod;

    @NotEmpty
    @Valid
    private List<BookingItemRequest> items;

    @Getter
    @Setter
    public static class BookingItemRequest {
        @NotNull
        private Long roomCategoryId;

        @NotNull
        private LocalDate checkInDate;

        @NotNull
        private LocalDate checkOutDate;

        @NotNull
        private Integer numberOfGuests;
    }
}
