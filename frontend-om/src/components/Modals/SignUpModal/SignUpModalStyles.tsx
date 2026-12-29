import { Dialog, styled } from "@mui/material";

const StyledSignUpModal = styled(Dialog)(({ theme }) => ({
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
    overflow: "visible",
    animation: "modal-appear 220ms ease-out",
  },

  "& .modal-container": {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    padding: "2.3rem",
    gap: "0.8rem",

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
    marginBottom: "0.4rem",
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
    marginBottom: "0.4rem",
  },

  "& .modal-form": {
    display: "flex",
    flexDirection: "column",
    gap: "0.9rem",
    marginTop: "0.4rem",
  },

  "& .modal-submit-button": {
    minHeight: "3rem",
    marginTop: "0.4rem",
    borderRadius: "0.7rem",
    backgroundColor: theme.palette.primary.main,
    fontWeight: 600,
    transition: "background-color 180ms ease, transform 180ms ease",

    "&:hover": {
      backgroundColor: theme.palette.primary.dark,
      transform: "translateY(-1px)",
    },

    "&:active": {
      transform: "scale(0.98)",
    },
  },

  "& .modal-switch-text": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    color: theme.palette.text.secondary,
    fontSize: "0.85rem",
    marginTop: "0.4rem",
  },

  "& .modal-switch-button": {
    minWidth: "auto",
    padding: "0 0.3rem",
    color: theme.palette.primary.main,
    fontWeight: 700,
    textTransform: "none",
  },

  "& .modal-alert": {
    marginTop: "0.4rem",
  },

  "@keyframes modal-appear": {
    from: {
      opacity: 0,
      transform: "scale(0.96)",
    },
    to: {
      opacity: 1,
      transform: "scale(1)",
    },
  },
}));

export default StyledSignUpModal;
