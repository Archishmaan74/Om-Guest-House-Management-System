import { Dialog, styled } from "@mui/material";

const StyledLogoutModal = styled(Dialog)(({ theme }) => ({
  "& .MuiBackdrop-root": {
    backgroundColor: "rgba(35, 28, 23, 0.62)",
    backdropFilter: "blur(3px)",
  },

  "& .MuiDialog-paper": {
    width: "100%",
    maxWidth: "380px",
    margin: "1rem",
    borderRadius: "16px",
    backgroundColor: theme.palette.background.paper,
  },

  "& .logout-modal-container": {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "1.8rem",
  },

  "& .logout-icon": {
    width: "3.5rem",
    height: "3.5rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    color: theme.palette.error.main,
    backgroundColor: theme.palette.action.hover,

    "& .MuiSvgIcon-root": {
      fontSize: "1.8rem",
    },
  },

  "& .logout-title": {
    padding: "1rem 0 0.4rem",
    color: theme.palette.text.primary,
    fontSize: "1.3rem",
    fontWeight: 700,
    textAlign: "center",
  },

  "& .logout-description": {
    color: theme.palette.text.secondary,
    fontSize: "0.9rem",
    textAlign: "center",
  },

  "& .logout-actions": {
    display: "flex",
    justifyContent: "center",
    gap: "0.7rem",
    width: "100%",
    padding: "1rem 0 0",
  },

  "& .logout-actions .MuiButton-root": {
    minHeight: "2.7rem",
    borderRadius: "0.6rem",
    textTransform: "none",
    fontWeight: 600,
  },
}));

export default StyledLogoutModal;
