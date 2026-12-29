import { useState, type FormEvent } from "react";
import {
  Alert,
  Box,
  Button,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import { useUpdateMyProfileMutation } from "../../../app/services/authApi";
import { AppConstants } from "../../../constants/om.constants";
import type { UserProfile } from "../../../types/auth";
import LogoutModal from "../LogoutModal/LogoutModal";
import StyledProfileModal from "./ProfileModalStyles";

interface ProfileModalProps {
  open: boolean;
  profile: UserProfile;
  onClose: () => void;
  onProfileUpdated: (token: string) => void;
  onLogout: () => void;
}

const ProfileModal = ({
  open,
  profile,
  onClose,
  onProfileUpdated,
  onLogout,
}: ProfileModalProps) => {
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [isEditing, setIsEditing] = useState(false);
  const [errorMessage, setErrorMessage] = useState(AppConstants.EMPTY_STRING);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const [updateMyProfile, { isLoading }] = useUpdateMyProfileMutation();

  const handleUpdateProfile = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(AppConstants.EMPTY_STRING);

    try {
      const response = await updateMyProfile({ name, email }).unwrap();

      localStorage.setItem(AppConstants.AUTH_TOKEN_KEY, response.data.token);

      onProfileUpdated(response.data.token);
      setIsEditing(false);
    } catch {
      setErrorMessage(
        "Unable to update your profile. Please check your details and try again.",
      );
    }
  };

  const handleCancelEdit = () => {
    setName(profile.name);
    setEmail(profile.email);
    setErrorMessage(AppConstants.EMPTY_STRING);
    setIsEditing(false);
  };

  const handleClose = () => {
    setName(profile.name);
    setEmail(profile.email);
    setIsEditing(false);
    setErrorMessage(AppConstants.EMPTY_STRING);
    setIsLogoutModalOpen(false);
    onClose();
  };

  const handleLogout = () => {
    setIsLogoutModalOpen(false);
    onLogout();
  };

  return (
    <>
      <StyledProfileModal
        open={open}
        onClose={handleClose}
        maxWidth={false}
        aria-labelledby="profile-modal-title"
      >
        <Box className="profile-modal-container">
          <IconButton
            className="profile-close-button"
            onClick={handleClose}
            aria-label="Close profile"
          >
            <CloseOutlinedIcon />
          </IconButton>

          <Box className="profile-header">
            <Box className="profile-avatar">
              <PersonOutlineOutlinedIcon />
            </Box>

            <Typography id="profile-modal-title" className="profile-title">
              My Profile
            </Typography>

            <Typography className="profile-description">
              Manage your account details.
            </Typography>
          </Box>

          {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

          {!isEditing && (
            <Box className="profile-details">
              <Box className="profile-detail">
                <Typography className="profile-label">Full Name</Typography>
                <Typography className="profile-value">
                  {profile.name}
                </Typography>
              </Box>

              <Box className="profile-detail">
                <Typography className="profile-label">Email Address</Typography>
                <Typography className="profile-value">
                  {profile.email}
                </Typography>
              </Box>

              <Button
                fullWidth
                variant="outlined"
                startIcon={<EditOutlinedIcon />}
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </Button>
            </Box>
          )}

          {isEditing && (
            <Box
              component="form"
              onSubmit={handleUpdateProfile}
              className="profile-form"
            >
              <TextField
                fullWidth
                label="Full Name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />

              <TextField
                fullWidth
                label="Email Address"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />

              <Box className="profile-form-actions">
                <Button
                  variant="outlined"
                  onClick={handleCancelEdit}
                  disabled={isLoading}
                >
                  Cancel
                </Button>

                <Button type="submit" variant="contained" disabled={isLoading}>
                  {isLoading ? "Saving..." : "Save Changes"}
                </Button>
              </Box>
            </Box>
          )}

          <Box className="profile-logout-section">
            <Button
              fullWidth
              color="error"
              variant="outlined"
              startIcon={<LogoutOutlinedIcon />}
              onClick={() => setIsLogoutModalOpen(true)}
            >
              Logout
            </Button>
          </Box>
        </Box>
      </StyledProfileModal>

      <LogoutModal
        open={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleLogout}
      />
    </>
  );
};

export default ProfileModal;
