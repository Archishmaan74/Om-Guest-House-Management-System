import { Dialog, styled } from "@mui/material";

const StyledForgotPasswordModal = styled(Dialog)(({ theme }) => ({
  "& .MuiBackdrop-root": {
    backgroundColor: "rgba(35, 28, 23, 0.62)",
    backdropFilter: "blur(3px)",
  },

  "& .MuiDialog-paper": {
    width: "100%",
    maxWidth: "440px",
    margin: "1rem",
    borderRadius: "18px",
    backgroundColor: theme.palette.background.paper,
    boxShadow: "0 24px 70px rgba(0, 0, 0, 0.2)",
  },

  "& .modal-container": {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    padding: "2.5rem",
    gap: "1rem",

    [theme.breakpoints.down("sm")]: {
      padding: "2rem 1.4rem",
    },
  },

  "& .modal-close-button": {
    position: "absolute",
    top: "0.8rem",
    right: "0.8rem",
    color: theme.palette.text.secondary,
  },

  "& .modal-brand": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.7rem",
    marginBottom: "0.5rem",
  },

  "& .navbar-logo": {
    width: "2.8rem",
    height: "2.8rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    color: theme.palette.primary.contrastText,
    backgroundColor: theme.palette.primary.main,
    borderRadius: "0.8rem",

    "& .MuiSvgIcon-root": {
      fontSize: "1.6rem",
    },
  },

  "& .navbar-brand-copy": {
    display: "flex",
    flexDirection: "column",
    gap: "0.1rem",
  },

  "& .navbar-brand-name": {
    color: theme.palette.text.primary,
    fontSize: "1.1rem",
    fontWeight: 700,
    lineHeight: 1.3,
    whiteSpace: "nowrap",
  },

  "& .navbar-brand-subtitle": {
    color: theme.palette.text.secondary,
    fontSize: "0.7rem",
    letterSpacing: "0.04rem",
    whiteSpace: "nowrap",
  },

  "& .modal-title": {
    color: theme.palette.text.primary,
    fontSize: "1.7rem",
    fontWeight: 700,
    textAlign: "center",
  },

  "& .modal-description": {
    color: theme.palette.text.secondary,
    fontSize: "0.9rem",
    textAlign: "center",
    marginBottom: "0.5rem",
  },

  "& .modal-form": {
    display: "flex",
    flexDirection: "column",
    gap: "1.1rem",
    marginTop: "0.5rem",
  },

  "& .modal-submit-button": {
    minHeight: "3rem",
    marginTop: "0.4rem",
    borderRadius: "0.7rem",
    backgroundColor: theme.palette.primary.main,
    fontWeight: 600,

    "&:hover": {
      backgroundColor: theme.palette.primary.dark,
    },
  },

  "& .modal-alert": {
    marginTop: "0.5rem",
  },

  "& .modal-back-button": {
    color: theme.palette.primary.main,
    fontWeight: 600,
    textTransform: "none",
  },
}));

export default StyledForgotPasswordModal;
