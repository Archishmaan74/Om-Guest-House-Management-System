
package com.omguesthouse.backend.controller;

import com.omguesthouse.backend.dto.ApiResponse;
import com.omguesthouse.backend.dto.ContactUsRequest;
import com.omguesthouse.backend.entity.ContactUs;
import com.omguesthouse.backend.service.ContactUsService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/contact")
public class ContactUsController {

    private final ContactUsService contactUsService;

    public ContactUsController(ContactUsService contactUsService) {
        this.contactUsService = contactUsService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ContactUs>> submitContactMessage(
            @Valid @RequestBody ContactUsRequest request
    ) {
        ContactUs savedContact =
                contactUsService.saveContactMessage(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(
                new ApiResponse<>(
                        true,
                        "Contact message submitted successfully",
                        savedContact
                )
        );
    }
}
