import { useState, type FormEvent } from "react";
import {
  Alert,
  Box,
  Button,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import { useForgotPasswordMutation } from "../../../app/services/authApi";
import { AppConstants } from "../../../constants/om.constants";
import StyledForgotPasswordModal from "./ForgotPasswordModalStyles";

interface ForgotPasswordModalProps {
  open: boolean;
  onClose: () => void;
}

const ForgotPasswordModal = ({ open, onClose }: ForgotPasswordModalProps) => {
  const [email, setEmail] = useState(AppConstants.EMPTY_STRING);
  const [successMessage, setSuccessMessage] = useState(
    AppConstants.EMPTY_STRING,
  );
  const [errorMessage, setErrorMessage] = useState(AppConstants.EMPTY_STRING);

  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccessMessage(AppConstants.EMPTY_STRING);
    setErrorMessage(AppConstants.EMPTY_STRING);

    try {
      const response = await forgotPassword({ email }).unwrap();
      setSuccessMessage(response.message);
    } catch (error) {
      if (
        typeof error === "object" &&
        error !== null &&
        "data" in error &&
        typeof error.data === "object" &&
        error.data !== null &&
        "message" in error.data &&
        typeof error.data.message === "string"
      ) {
        setErrorMessage(error.data.message);
      } else {
        setErrorMessage("Unable to process your request. Please try again.");
      }
    }
  };

  const handleClose = () => {
    setEmail(AppConstants.EMPTY_STRING);
    setSuccessMessage(AppConstants.EMPTY_STRING);
    setErrorMessage(AppConstants.EMPTY_STRING);
    onClose();
  };

  return (
    <StyledForgotPasswordModal
      open={open}
      onClose={handleClose}
      maxWidth={false}
      aria-labelledby="forgot-password-modal-title"
    >
      <Box className="modal-container">
        <IconButton
          className="modal-close-button"
          onClick={handleClose}
          aria-label="Close forgot password modal"
        >
          <CloseOutlinedIcon />
        </IconButton>

        <Box className="modal-brand">
          <Box className="navbar-logo">
            <ApartmentOutlinedIcon />
          </Box>

          <Box className="navbar-brand-copy">
            <Typography component="span" className="navbar-brand-name">
              OM Guest House
            </Typography>

            <Typography component="span" className="navbar-brand-subtitle">
              Comfort. Care. Hospitality.
            </Typography>
          </Box>
        </Box>

        <Typography id="forgot-password-modal-title" className="modal-title">
          Forgot Password?
        </Typography>

        <Typography className="modal-description">
          Enter your registered email address and we'll send you a password
          reset link.
        </Typography>

        {successMessage && (
          <Alert severity="success" className="modal-alert">
            {successMessage}
          </Alert>
        )}

        {errorMessage && (
          <Alert severity="error" className="modal-alert">
            {errorMessage}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} className="modal-form">
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            className="modal-submit-button"
            disabled={isLoading}
          >
            {isLoading ? "Sending..." : "Send Reset Link"}
          </Button>
        </Box>

        <Button className="modal-back-button" onClick={handleClose} fullWidth>
          Back to Login
        </Button>
      </Box>
    </StyledForgotPasswordModal>
  );
};

export default ForgotPasswordModal;
