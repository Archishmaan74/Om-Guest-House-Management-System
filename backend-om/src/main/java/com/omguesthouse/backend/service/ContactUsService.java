
package com.omguesthouse.backend.service;

import com.omguesthouse.backend.dto.ContactUsRequest;
import com.omguesthouse.backend.entity.ContactUs;
import com.omguesthouse.backend.repository.ContactUsRepository;
import org.springframework.stereotype.Service;

@Service
public class ContactUsService {

    private final ContactUsRepository contactUsRepository;

    public ContactUsService(ContactUsRepository contactUsRepository) {
        this.contactUsRepository = contactUsRepository;
    }

    public ContactUs saveContactMessage(ContactUsRequest request) {

        ContactUs contactUs = new ContactUs();

        contactUs.setFullName(request.getFullName().trim());
        contactUs.setEmail(request.getEmail().trim());
        contactUs.setMessage(request.getMessage().trim());

        return contactUsRepository.save(contactUs);
    }
}
