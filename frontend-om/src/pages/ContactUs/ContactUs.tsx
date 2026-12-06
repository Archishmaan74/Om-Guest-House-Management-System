import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import { ContactUsStyles } from "./ContactUsStyles";

const ContactUs = () => {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Backend API integration can be added later.
  };

  return (
    <ContactUsStyles>
      <Container maxWidth="lg">
        <Box className="contact-container">
          {/* Heading */}
          <Box sx={{ mb: 3 }}>
            <Typography className="section-label">CONTACT US</Typography>

            <Typography className="page-heading">Get in Touch</Typography>

            <Typography className="intro-text">
              We'd love to hear from you. Contact us for bookings, enquiries or
              assistance.
            </Typography>
          </Box>

          {/* Contact Information */}
          <Box className="contact-cards">
            {/* Call Us */}
            <Paper elevation={0} className="info-card">
              <Typography className="info-icon">☎</Typography>

              <Typography variant="h6" className="info-title">
                Call Us
              </Typography>

              <Typography className="info-description">9415263081</Typography>
            </Paper>

            {/* Email Us */}
            <Paper elevation={0} className="info-card">
              <Typography className="info-icon">✉</Typography>

              <Typography variant="h6" className="info-title">
                Email Us
              </Typography>

              <Typography className="info-description">
                sheo76@gmail.comS
              </Typography>
            </Paper>
          </Box>

          {/* Contact Form */}
          <Paper elevation={0} className="form-card">
            <Typography variant="h5" className="form-heading">
              Send Us a Message
            </Typography>

            <Box component="form" onSubmit={handleSubmit}>
              {/* Full Name */}
              <Box className="form-field">
                <Typography className="field-label">Full Name</Typography>

                <TextField
                  fullWidth
                  required
                  placeholder="Enter your name"
                  className="form-input"
                />
              </Box>

              {/* Email Address */}
              <Box className="form-field">
                <Typography className="field-label">Email Address</Typography>

                <TextField
                  fullWidth
                  required
                  type="email"
                  placeholder="Enter your email"
                  className="form-input"
                />
              </Box>

              {/* Message */}
              <Box className="form-field">
                <Typography className="field-label">Message</Typography>

                <TextField
                  fullWidth
                  required
                  multiline
                  rows={4}
                  placeholder="Write your message..."
                  className="form-input"
                />
              </Box>

              {/* Submit Button */}
              <Button
                type="submit"
                fullWidth
                variant="contained"
                className="submit-button"
              >
                Send Message
              </Button>
            </Box>
          </Paper>

          {/* Google Maps Location */}
          <Box className="location-section">
            <Typography variant="h5" className="location-heading">
              📍 Our Location
            </Typography>

            <Typography className="location-description">
              Find us easily and plan your visit to OM Guest House.
            </Typography>

            <Box className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.5459843450185!2d83.00531529999999!3d25.285853999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e31ed1389b921%3A0x6e83c556478616a2!2sOm%20Guest%20House!5e0!3m2!1sen!2sin!4v1796544555296!5m2!1sen!2sin"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="OM Guest House Location"
              />
            </Box>
          </Box>

          {/* Footer Tagline */}
          <Typography className="contact-tagline">
            A Home Beyond Home – Where Comfort Meets Care.
          </Typography>
        </Box>
      </Container>
    </ContactUsStyles>
  );
};

export default ContactUs;
