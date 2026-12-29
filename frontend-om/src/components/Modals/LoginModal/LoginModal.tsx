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
import { useLoginMutation } from "../../../app/services/authApi";
import { AppConstants } from "../../../constants/om.constants";
import StyledLoginModal from "./LoginModalStyles";
import ForgotPasswordModal from "../ForgotPasswordModal/ForgotPasswordModal";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onSwitchToSignUp: () => void;
  onLoginSuccess: (token: string) => void;
}

const LoginModal = ({
  open,
  onClose,
  onSwitchToSignUp,
  onLoginSuccess,
}: LoginModalProps) => {
  const [email, setEmail] = useState(AppConstants.EMPTY_STRING);
  const [password, setPassword] = useState(AppConstants.EMPTY_STRING);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState(AppConstants.EMPTY_STRING);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);

  const [login, { isLoading }] = useLoginMutation();

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(AppConstants.EMPTY_STRING);

    try {
      const response = await login({ email, password }).unwrap();
      onLoginSuccess(response.data.token);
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
          "Unable to log in. Please check your credentials and try again.",
        );
      }
    }
  };

  const handleClose = () => {
    setEmail(AppConstants.EMPTY_STRING);
    setPassword(AppConstants.EMPTY_STRING);
    setErrorMessage(AppConstants.EMPTY_STRING);
    setShowPassword(false);
    onClose();
  };

  return (
    <>
      <StyledLoginModal
        open={open}
        onClose={handleClose}
        maxWidth={false}
        aria-labelledby="login-modal-title"
      >
        <Box className="modal-container">
          <IconButton
            className="modal-close-button"
            onClick={handleClose}
            aria-label="Close login modal"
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

          <Typography id="login-modal-title" className="modal-title">
            Welcome Back
          </Typography>

          <Typography className="modal-description">
            Log in to continue to your account.
          </Typography>

          {errorMessage && (
            <Alert severity="error" className="modal-alert">
              {errorMessage}
            </Alert>
          )}

          <Box component="form" onSubmit={handleLogin} className="modal-form">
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
              autoComplete="current-password"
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

            <Button
              type="submit"
              fullWidth
              variant="contained"
              className="modal-submit-button"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </Box>

          <Typography className="modal-switch-text">
            Don't have an account?{" "}
            <Button className="modal-switch-button" onClick={onSwitchToSignUp}>
              Sign Up
            </Button>
          </Typography>

          <Box className="modal-forgot-password">
            <Button
              className="modal-forgot-password-button"
              onClick={() => setForgotPasswordOpen(true)}
            >
              Forgot Password?
            </Button>
          </Box>
        </Box>
      </StyledLoginModal>

      <ForgotPasswordModal
        open={forgotPasswordOpen}
        onClose={() => setForgotPasswordOpen(false)}
      />
    </>
  );
};

export default LoginModal;
