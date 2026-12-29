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
import { useSignUpMutation } from "../../../app/services/authApi";
import { AppConstants } from "../../../constants/om.constants";
import StyledSignUpModal from "./SignUpModalStyles";

interface SignUpModalProps {
  open: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
}

const SignUpModal = ({ open, onClose, onSwitchToLogin }: SignUpModalProps) => {
  const [name, setName] = useState(AppConstants.EMPTY_STRING);
  const [email, setEmail] = useState(AppConstants.EMPTY_STRING);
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

  const [signUp, { isLoading }] = useSignUpMutation();

  const handleSignUp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(AppConstants.EMPTY_STRING);
    setSuccessMessage(AppConstants.EMPTY_STRING);

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    try {
      const response = await signUp({ name, email, password }).unwrap();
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
        setErrorMessage(
          "Unable to create your account. Please check your details and try again.",
        );
      }
    }
  };

  const handleClose = () => {
    setName(AppConstants.EMPTY_STRING);
    setEmail(AppConstants.EMPTY_STRING);
    setPassword(AppConstants.EMPTY_STRING);
    setConfirmPassword(AppConstants.EMPTY_STRING);
    setErrorMessage(AppConstants.EMPTY_STRING);
    setSuccessMessage(AppConstants.EMPTY_STRING);
    setShowPassword(false);
    setShowConfirmPassword(false);
    onClose();
  };

  const handleSwitchToLogin = () => {
    setName(AppConstants.EMPTY_STRING);
    setEmail(AppConstants.EMPTY_STRING);
    setPassword(AppConstants.EMPTY_STRING);
    setConfirmPassword(AppConstants.EMPTY_STRING);
    setErrorMessage(AppConstants.EMPTY_STRING);
    setSuccessMessage(AppConstants.EMPTY_STRING);
    onSwitchToLogin();
  };

  return (
    <StyledSignUpModal
      open={open}
      onClose={handleClose}
      maxWidth={false}
      aria-labelledby="signup-modal-title"
    >
      <Box className="modal-container">
        <IconButton
          className="modal-close-button"
          onClick={handleClose}
          aria-label="Close signup modal"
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

        <Typography id="signup-modal-title" className="modal-title">
          Create Account
        </Typography>

        <Typography className="modal-description">
          Sign up to enjoy a comfortable stay with us.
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

        {!successMessage && (
          <Box component="form" onSubmit={handleSignUp} className="modal-form">
            <TextField
              fullWidth
              label="Full Name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              autoComplete="name"
            />

            <TextField
              fullWidth
              label="Email Address"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="email"
            />

            <TextField
              fullWidth
              label="Password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              autoComplete="new-password"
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
              label="Confirm Password"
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
              disabled={isLoading}
            >
              {isLoading ? "Creating Account..." : "Sign Up"}
            </Button>
          </Box>
        )}

        {successMessage && (
          <Button
            fullWidth
            variant="contained"
            className="modal-submit-button"
            onClick={handleSwitchToLogin}
          >
            Go to Login
          </Button>
        )}

        {!successMessage && (
          <Typography className="modal-switch-text">
            Already have an account?{" "}
            <Button
              className="modal-switch-button"
              onClick={handleSwitchToLogin}
            >
              Login
            </Button>
          </Typography>
        )}
      </Box>
    </StyledSignUpModal>
  );
};

export default SignUpModal;
