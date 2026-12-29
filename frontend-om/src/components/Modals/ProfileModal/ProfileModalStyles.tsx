import { Dialog, styled } from "@mui/material";

const StyledProfileModal = styled(Dialog)(({ theme }) => ({
  "& .MuiBackdrop-root": {
    backgroundColor: "rgba(35, 28, 23, 0.62)",
    backdropFilter: "blur(3px)",
  },

  "& .MuiDialog-paper": {
    width: "100%",
    maxWidth: "460px",
    margin: "1rem",
    borderRadius: "18px",
    backgroundColor: theme.palette.background.paper,
    boxShadow: "0 24px 70px rgba(0, 0, 0, 0.2)",
  },

  "& .profile-modal-container": {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    padding: "2.4rem",
    gap: "1.2rem",

    [theme.breakpoints.down("sm")]: {
      padding: "2rem 1.4rem",
    },
  },

  "& .profile-close-button": {
    position: "absolute",
    top: "0.8rem",
    right: "0.8rem",
    color: theme.palette.text.secondary,
  },

  "& .profile-header": {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.4rem",
  },

  "& .profile-avatar": {
    width: "4rem",
    height: "4rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    color: theme.palette.primary.main,
    backgroundColor: theme.palette.action.hover,

    "& .MuiSvgIcon-root": {
      fontSize: "2.2rem",
    },
  },

  "& .profile-title": {
    color: theme.palette.text.primary,
    fontSize: "1.6rem",
    fontWeight: 700,
  },

  "& .profile-description": {
    color: theme.palette.text.secondary,
    fontSize: "0.9rem",
  },

  "& .profile-details": {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },

  "& .profile-detail": {
    display: "flex",
    flexDirection: "column",
    gap: "0.3rem",
    padding: "0.9rem",
    borderRadius: "0.7rem",
    backgroundColor: theme.palette.action.hover,
  },

  "& .profile-label": {
    color: theme.palette.text.secondary,
    fontSize: "0.8rem",
  },

  "& .profile-value": {
    color: theme.palette.text.primary,
    fontSize: "0.95rem",
    fontWeight: 600,
    overflowWrap: "anywhere",
  },

  "& .profile-form": {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },

  "& .profile-form-actions": {
    display: "flex",
    justifyContent: "flex-end",
    gap: "0.7rem",
  },

  "& .profile-logout-section": {
    paddingTop: "1rem",
    borderTop: `1px solid ${theme.palette.divider}`,
  },
}));

export default StyledProfileModal;
