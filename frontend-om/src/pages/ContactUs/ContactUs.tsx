import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  Alert,
  CircularProgress,
} from "@mui/material";
import { useState } from "react";

import { ContactUsStyles } from "./ContactUsStyles";
import { useSubmitContactMessageMutation } from "../../app/services/contactUsApi";
import { AppConstants } from "../../constants/om.constants";
import PhoneOutlined from "@mui/icons-material/PhoneOutlined";
import EmailOutlined from "@mui/icons-material/EmailOutlined";
import LocationOnOutlined from "@mui/icons-material/LocationOnOutlined";
import Loader from "../../components/Loader/Loader";

const ContactUs = () => {
  const [submitContactMessage, { isLoading }] =
    useSubmitContactMessageMutation();

  const [fullName, setFullName] = useState(AppConstants.EMPTY_STRING);
  const [email, setEmail] = useState(AppConstants.EMPTY_STRING);
  const [message, setMessage] = useState(AppConstants.EMPTY_STRING);

  const [successMessage, setSuccessMessage] = useState(
    AppConstants.EMPTY_STRING,
  );
  const [errorMessage, setErrorMessage] = useState(AppConstants.EMPTY_STRING);

  const handleSubmit = async () => {
    setSuccessMessage(AppConstants.EMPTY_STRING);
    setErrorMessage(AppConstants.EMPTY_STRING);

    try {
      await submitContactMessage({
        fullName: fullName.trim(),
        email: email.trim(),
        message: message.trim(),
      }).unwrap();

      setSuccessMessage("Your message has been submitted successfully!");

      setFullName(AppConstants.EMPTY_STRING);
      setEmail(AppConstants.EMPTY_STRING);
      setMessage(AppConstants.EMPTY_STRING);
    } catch {
      setErrorMessage("Unable to submit your message. Please try again later.");
    }
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <ContactUsStyles>
      <Container maxWidth="lg">
        <Box className="contact-container">
          <Box className="contact-header">
            <Typography className="section-label">CONTACT US</Typography>
            <Typography className="page-heading">Get in Touch</Typography>
            <Typography className="intro-text">
              We'd love to hear from you. Contact us for bookings, enquiries or
              assistance.
            </Typography>
          </Box>

          <Box className="contact-cards">
            <Paper elevation={0} className="info-card">
              <PhoneOutlined className="info-icon" />
              <Typography variant="h6" className="info-title">
                Call Us
              </Typography>
              <Typography className="info-description">9415263081</Typography>
            </Paper>

            <Paper elevation={0} className="info-card">
              <EmailOutlined className="info-icon" />
              <Typography variant="h6" className="info-title">
                Email Us
              </Typography>
              <Typography className="info-description">
                sheo76@gmail.com
              </Typography>
            </Paper>
          </Box>

          <Paper elevation={0} className="form-card">
            <Typography variant="h5" className="form-heading">
              Send Us a Message
            </Typography>

            {successMessage && (
              <Alert severity="success" className="form-alert">
                {successMessage}
              </Alert>
            )}

            {errorMessage && (
              <Alert severity="error" className="form-alert">
                {errorMessage}
              </Alert>
            )}

            <form
              onSubmit={(event) => {
                event.preventDefault();
                handleSubmit();
              }}
            >
              <Box className="form-field">
                <TextField
                  fullWidth
                  required
                  label="Full Name"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  className="form-input"
                  slotProps={{
                    htmlInput: { maxLength: 100 },
                  }}
                />
              </Box>

              <Box className="form-field">
                <TextField
                  fullWidth
                  required
                  type="email"
                  label="Email Address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="form-input"
                  slotProps={{
                    htmlInput: { maxLength: 150 },
                  }}
                />
              </Box>

              <Box className="form-field">
                <TextField
                  fullWidth
                  required
                  multiline
                  rows={4}
                  label="Message"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="form-input"
                  slotProps={{
                    htmlInput: { maxLength: 5000 },
                  }}
                />
              </Box>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                className="submit-button"
                disabled={isLoading}
              >
                {isLoading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Send Message"
                )}
              </Button>
            </form>
          </Paper>

          <Box className="location-section">
            <Typography variant="h5" className="location-heading">
              <LocationOnOutlined />
              Our Location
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

          <Typography className="contact-tagline">
            A Home Beyond Home – Where Comfort Meets Care.
          </Typography>
        </Box>
      </Container>
    </ContactUsStyles>
  );
};

export default ContactUs;
