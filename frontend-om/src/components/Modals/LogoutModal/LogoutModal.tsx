import {
  Box,
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import StyledLogoutModal from "./LogoutModalStyles";

interface LogoutModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const LogoutModal = ({ open, onClose, onConfirm }: LogoutModalProps) => {
  return (
    <StyledLogoutModal
      open={open}
      onClose={onClose}
      maxWidth={false}
      aria-labelledby="logout-modal-title"
    >
      <Box className="logout-modal-container">
        <Box className="logout-icon">
          <LogoutOutlinedIcon />
        </Box>

        <DialogTitle id="logout-modal-title" className="logout-title">
          Logout
        </DialogTitle>

        <DialogContent>
          <Typography className="logout-description">
            Are you sure you want to logout of your account?
          </Typography>
        </DialogContent>

        <DialogActions className="logout-actions">
          <Button variant="outlined" onClick={onClose}>
            Cancel
          </Button>

          <Button variant="contained" color="error" onClick={onConfirm}>
            Yes, Logout
          </Button>
        </DialogActions>
      </Box>
    </StyledLogoutModal>
  );
};

export default LogoutModal;
