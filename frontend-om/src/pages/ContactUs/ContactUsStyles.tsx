import { styled } from "@mui/material/styles";

export const ContactUsStyles = styled("div")(({ theme }) => ({
  width: "100%",
  minWidth: 0,
  backgroundColor: "#FAF8F5",
  padding: theme.spacing(5, 0),

  ".contact-container": {
    backgroundColor: "#FCFBF9",
    border: "1px solid #E9E0D7",
    borderRadius: "24px",
    padding: theme.spacing(4),
    boxSizing: "border-box",
  },

  /* Heading */
  ".section-label": {
    color: "#8B5E3C",
    fontSize: "13px",
    fontWeight: 700,
    letterSpacing: "2px",
  },

  ".page-heading": {
    color: "#8B5E3C",
    fontWeight: 700,
    fontSize: "42px",
    marginTop: theme.spacing(0.5),
  },

  ".intro-text": {
    color: "#6B665F",
    marginTop: theme.spacing(1),
    fontSize: "17px",
  },

  /* Contact information cards */
  ".contact-cards": {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: theme.spacing(2),
    marginBottom: theme.spacing(3),
  },

  ".info-card": {
    padding: theme.spacing(2.5),
    borderRadius: "14px",
    backgroundColor: "#FFFFFF",
    boxShadow: "0 2px 12px rgba(80, 55, 35, 0.05)",
  },

  ".info-icon": {
    color: "#8B5E3C",
    fontSize: "27px",
  },

  ".info-title": {
    fontWeight: 700,
    marginTop: theme.spacing(1),
    color: "#2D2A26",
  },

  ".info-description": {
    color: "#6B665F",
  },

  /* Contact form */
  ".form-card": {
    padding: theme.spacing(2.5),
    borderRadius: "14px",
    backgroundColor: "#FFFFFF",
    boxShadow: "0 2px 12px rgba(80, 55, 35, 0.05)",
    marginBottom: theme.spacing(3),
  },

  ".form-heading": {
    fontWeight: 700,
    color: "#2D2A26",
    marginBottom: theme.spacing(2),
  },

  ".form-field": {
    marginBottom: theme.spacing(2),
  },

  ".field-label": {
    color: "#6B665F",
    marginBottom: theme.spacing(1),
  },

  ".form-input": {
    "& .MuiOutlinedInput-root": {
      backgroundColor: "#F7F5F1",
      borderRadius: "10px",

      "& fieldset": {
        border: "none",
      },

      "&:hover fieldset": {
        border: "none",
      },

      "&.Mui-focused fieldset": {
        border: "1px solid #8B5E3C",
      },
    },
  },

  ".submit-button": {
    padding: theme.spacing(1.5),
    borderRadius: "10px",
    backgroundColor: "#8B5E3C",
    color: "#FFFFFF",
    fontSize: "16px",
    fontWeight: 700,
    textTransform: "none",

    "&:hover": {
      backgroundColor: "#70472D",
    },
  },

  /* Google Maps */
  ".location-section": {
    marginBottom: theme.spacing(3),
  },

  ".location-heading": {
    color: "#70472D",
    fontWeight: 700,
    marginBottom: theme.spacing(0.5),
  },

  ".location-description": {
    color: "#6B665F",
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

  /* Footer tagline */
  ".contact-tagline": {
    textAlign: "center",
    color: "#8B5E3C",
    fontWeight: 700,
    fontSize: "19px",
    paddingTop: theme.spacing(1),
  },

  /* Responsive design */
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
