import { styled } from "@mui/material/styles";

export const ContactUsStyles = styled("div")(({ theme }) => ({
  width: "100%",
  minWidth: 0,
  backgroundColor: theme.palette.background.default,
  padding: theme.spacing(5, 0),

  ".contact-container": {
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: "24px",
    padding: theme.spacing(4),
    boxSizing: "border-box",
  },

  ".contact-header": {
    marginBottom: theme.spacing(3),
  },

  ".section-label": {
    color: theme.palette.primary.main,
    fontSize: "13px",
    fontWeight: 700,
    letterSpacing: "2px",
  },

  ".page-heading": {
    color: theme.palette.primary.main,
    fontWeight: 700,
    fontSize: "42px",
    marginTop: theme.spacing(0.5),
  },

  ".intro-text": {
    color: theme.palette.text.secondary,
    marginTop: theme.spacing(1),
    fontSize: "17px",
  },

  ".contact-cards": {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: theme.spacing(2),
    marginBottom: theme.spacing(3),
  },

  ".info-card": {
    padding: theme.spacing(2.5),
    borderRadius: "14px",
    backgroundColor: theme.palette.background.paper,
    boxShadow: theme.shadows[1],
  },

  ".info-icon": {
    color: theme.palette.primary.main,
    fontSize: "27px",
  },

  ".info-title": {
    fontWeight: 700,
    marginTop: theme.spacing(1),
    color: theme.palette.text.primary,
  },

  ".info-description": {
    color: theme.palette.text.secondary,
  },

  ".form-card": {
    padding: theme.spacing(2.5),
    borderRadius: "14px",
    backgroundColor: theme.palette.background.paper,
    boxShadow: theme.shadows[1],
    marginBottom: theme.spacing(3),
  },

  ".form-heading": {
    fontWeight: 700,
    color: theme.palette.text.primary,
    marginBottom: theme.spacing(2),
  },

  ".form-alert": {
    marginBottom: theme.spacing(2),
  },

  ".form-field": {
    marginBottom: theme.spacing(2),
  },

  ".form-input": {
    "& .MuiOutlinedInput-root": {
      backgroundColor: theme.palette.action.hover,
      borderRadius: "10px",

      "& fieldset": {
        borderColor: theme.palette.divider,
      },

      "&:hover fieldset": {
        borderColor: theme.palette.primary.main,
      },

      "&.Mui-focused fieldset": {
        borderColor: theme.palette.primary.main,
      },
    },

    "& .MuiInputLabel-root": {
      color: theme.palette.text.secondary,
    },

    "& .MuiInputLabel-root.Mui-focused": {
      color: theme.palette.primary.main,
    },
  },

  ".submit-button": {
    padding: theme.spacing(1.5),
    borderRadius: "10px",
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    fontSize: "16px",
    fontWeight: 700,
    textTransform: "none",

    "&:hover": {
      backgroundColor: theme.palette.primary.dark,
    },
  },

  ".location-section": {
    marginBottom: theme.spacing(3),
  },

  ".location-heading": {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(1),
    color: theme.palette.primary.dark,
    fontWeight: 700,
    marginBottom: theme.spacing(0.5),
  },

  ".location-description": {
    color: theme.palette.text.secondary,
    marginBottom: theme.spacing(2),
  },

  ".map-container": {
    width: "100%",
    height: "420px",
    borderRadius: "14px",
    overflow: "hidden",

    "& iframe": {
      width: "100%",
      height: "100%",
      border: 0,
      display: "block",
    },
  },

  ".contact-tagline": {
    textAlign: "center",
    color: theme.palette.primary.main,
    fontWeight: 700,
    fontSize: "19px",
    paddingTop: theme.spacing(1),
  },

  [theme.breakpoints.down("md")]: {
    ".contact-container": {
      padding: theme.spacing(3),
    },

    ".page-heading": {
      fontSize: "34px",
    },

    ".map-container": {
      height: "350px",
    },
  },

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2, 0),

    ".contact-container": {
      padding: theme.spacing(2),
      borderRadius: "16px",
    },

    ".page-heading": {
      fontSize: "30px",
    },

    ".intro-text": {
      fontSize: "14px",
    },

    ".contact-cards": {
      gridTemplateColumns: "1fr",
      gap: theme.spacing(1.5),
    },

    ".info-card": {
      padding: theme.spacing(2),
    },

    ".form-card": {
      padding: theme.spacing(2),
    },

    ".map-container": {
      height: "280px",
    },

    ".contact-tagline": {
      fontSize: "14px",
      lineHeight: 1.6,
    },
  },
}));
