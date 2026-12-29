import { useState, type FormEvent } from "react";
import {
  Alert,
  Box,
  Button,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import { useResetPasswordMutation } from "../../../app/services/authApi";
import { AppConstants } from "../../../constants/om.constants";
import StyledResetPasswordModal from "./ResetPasswordModalStyles";

interface ResetPasswordModalProps {
  open: boolean;
  token: string;
  onClose: () => void;
}

const ResetPasswordModal = ({
  open,
  token,
  onClose,
}: ResetPasswordModalProps) => {
  const [password, setPassword] = useState(AppConstants.EMPTY_STRING);
  const [confirmPassword, setConfirmPassword] = useState(
    AppConstants.EMPTY_STRING,
  );
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState(AppConstants.EMPTY_STRING);
  const [successMessage, setSuccessMessage] = useState(
    AppConstants.EMPTY_STRING,
  );

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setErrorMessage(AppConstants.EMPTY_STRING);

    if (!token) {
      setErrorMessage(
        "This password reset link is invalid. Please request a new link.",
      );
      return;
    }

    if (password.length < 8) {
      setErrorMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    try {
      const response = await resetPassword({
        token,
        password,
      }).unwrap();

      setSuccessMessage(
        response.message || "Your password has been reset successfully.",
      );

      setPassword(AppConstants.EMPTY_STRING);
      setConfirmPassword(AppConstants.EMPTY_STRING);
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
        setErrorMessage(
          "Unable to reset your password. Please request a new reset link.",
        );
      }
    }
  };

  const handleClose = () => {
    setPassword(AppConstants.EMPTY_STRING);
    setConfirmPassword(AppConstants.EMPTY_STRING);
    setErrorMessage(AppConstants.EMPTY_STRING);
    setSuccessMessage(AppConstants.EMPTY_STRING);
    setShowPassword(false);
    setShowConfirmPassword(false);
    onClose();
  };

  return (
    <StyledResetPasswordModal
      open={open}
      onClose={handleClose}
      maxWidth={false}
      aria-labelledby="reset-password-modal-title"
    >
      <Box className="modal-container">
        <IconButton
          className="modal-close-button"
          onClick={handleClose}
          aria-label="Close reset password modal"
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

        <Typography id="reset-password-modal-title" className="modal-title">
          Reset Password
        </Typography>

        <Typography className="modal-description">
          Create a new password for your OM Guest House account.
        </Typography>

        {errorMessage && (
          <Alert severity="error" className="modal-alert">
            {errorMessage}
          </Alert>
        )}

        {successMessage && (
          <Alert severity="success" className="modal-alert">
            {successMessage}
          </Alert>
        )}

        {!successMessage && (
          <Box component="form" onSubmit={handleSubmit} className="modal-form">
            <TextField
              fullWidth
              label="New Password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              autoComplete="new-password"
              helperText="Password must contain at least 8 characters."
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? (
                          <VisibilityOffOutlinedIcon />
                        ) : (
                          <VisibilityOutlinedIcon />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            <TextField
              fullWidth
              label="Confirm New Password"
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
              autoComplete="new-password"
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        edge="end"
                        aria-label="Toggle confirm password visibility"
                      >
                        {showConfirmPassword ? (
                          <VisibilityOffOutlinedIcon />
                        ) : (
                          <VisibilityOutlinedIcon />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              className="modal-submit-button"
              disabled={isLoading || !token}
            >
              {isLoading ? "Resetting Password..." : "Reset Password"}
            </Button>
          </Box>
        )}

        {successMessage && (
          <Button className="modal-back-button" fullWidth onClick={handleClose}>
            Back to Home
          </Button>
        )}
      </Box>
    </StyledResetPasswordModal>
  );
};

export default ResetPasswordModal;
