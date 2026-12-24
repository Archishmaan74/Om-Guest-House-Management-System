import { styled } from "@mui/material/styles";
import { gradients } from "../../theme/theme";

interface RoomsStylesProps {
  heroImage?: string;
}

const RoomsStyles = styled("div", {
  shouldForwardProp: (prop) => prop !== "heroImage",
})<RoomsStylesProps>(({ theme, heroImage }) => ({
  width: "100%",
  minWidth: 0,

  "& .rooms-page": {
    width: "100%",
    paddingBottom: theme.spacing(3),
  },

  "& .rooms-hero": {
    position: "relative",
    isolation: "isolate",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: "19rem",
    padding: theme.spacing(5, 7),
    overflow: "hidden",
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.paper,
    boxShadow: theme.shadows[1],
  },

  "& .hero-content": {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    width: "55%",
    maxWidth: "43rem",
  },

  "& .hero-eyebrow": {
    marginBottom: theme.spacing(1),
    color: theme.palette.primary.main,
    fontWeight: 700,
    letterSpacing: "0.1rem",
  },

  "& .hero-title": {
    color: theme.palette.text.primary,
    fontWeight: 700,
  },

  "& .hero-description": {
    maxWidth: "35rem",
    marginTop: theme.spacing(1.5),
    color: theme.palette.text.secondary,
    lineHeight: 1.7,
  },

  "& .hero-art": {
    position: "absolute",
    zIndex: -1,
    inset: 0,
    left: "48%",
    backgroundImage: heroImage
      ? `url("${heroImage}"), ${gradients.hero}`
      : gradients.hero,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",

    "&::before": {
      content: '""',
      position: "absolute",
      inset: 0,
      background: gradients.heroOverlay,
    },
  },

  "& .room-catalogue": {
    width: "100%",
  },

  "& .catalogue-heading": {
    marginBottom: theme.spacing(2),

    "& .MuiTypography-h4": {
      color: theme.palette.text.primary,
      fontWeight: 700,
    },

    "& .MuiTypography-body1": {
      marginTop: theme.spacing(0.5),
    },
  },

  "& .catalogue-toolbar": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: theme.spacing(2),
    marginBottom: theme.spacing(2),
  },

  "& .filter-controls": {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: theme.spacing(1),
  },

  "& .all-rooms-button": {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(0.5),
    padding: theme.spacing(1, 1.5),
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
    textTransform: "none",

    "&.Mui-selected": {
      color: theme.palette.primary.main,
      backgroundColor: theme.palette.action.selected,
    },
  },

  "& .filter-buttons": {
    display: "flex",
    flexWrap: "wrap",
    gap: theme.spacing(1),

    "& .MuiToggleButton-root": {
      display: "flex",
      alignItems: "center",
      gap: theme.spacing(0.5),
      padding: theme.spacing(1, 1.5),
      border: `1px solid ${theme.palette.divider}`,
      borderRadius: theme.shape.borderRadius,
      textTransform: "none",
    },

    "& .MuiToggleButton-root.Mui-selected": {
      color: theme.palette.primary.main,
      backgroundColor: theme.palette.action.selected,
    },

    "& .MuiSvgIcon-root": {
      fontSize: "1.1rem",
    },
  },

  "& .sort-control": {
    minWidth: "190px",
    backgroundColor: theme.palette.background.paper,
  },

  "& .rooms-grid": {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: theme.spacing(2),
  },

  "& .room-card": {
    display: "grid",
    gridTemplateColumns: "1fr 1.1fr",
    minWidth: 0,
    overflow: "hidden",
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
    boxShadow: theme.shadows[1],
    backgroundColor: theme.palette.background.paper,
  },

  "& .room-image-placeholder": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "220px",
    backgroundColor: theme.palette.action.selected,
    color: theme.palette.primary.main,

    "& .MuiSvgIcon-root": {
      fontSize: "2rem",
    },
  },

  "& .room-card-content": {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    minWidth: 0,
  },

  "& .room-card .MuiCardContent-root": {
    padding: theme.spacing(1.5),
  },

  "& .room-name": {
    fontWeight: 700,
    lineHeight: 1.5,
  },

  "& .room-description": {
    marginTop: theme.spacing(0.5),
    minHeight: "2.5rem",
  },

  "& .room-details": {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: theme.spacing(1),
    marginTop: theme.spacing(1.5),
  },

  "& .room-detail": {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(0.5),

    "& .MuiSvgIcon-root": {
      fontSize: "1rem",
      color: theme.palette.text.secondary,
    },
  },

  "& .room-card-actions": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: theme.spacing(1),
    padding: theme.spacing(1.5),
  },

  "& .room-price": {
    "& .MuiTypography-h6": {
      color: theme.palette.primary.main,
      fontWeight: 700,
    },

    "& .MuiTypography-caption": {
      display: "block",
    },
  },

  "& .room-card-actions .MuiButton-root": {
    textTransform: "none",
    whiteSpace: "nowrap",
  },

  "& .empty-state": {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: theme.spacing(1.5),
    padding: theme.spacing(6, 2),
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
    textAlign: "center",

    "& .MuiSvgIcon-root": {
      fontSize: "2.5rem",
      color: theme.palette.primary.main,
    },
  },

  [theme.breakpoints.down("xl")]: {
    "& .rooms-grid": {
      gridTemplateColumns: "1fr 1fr",
    },
  },

  [theme.breakpoints.down("md")]: {
    "& .rooms-hero": {
      minHeight: "17rem",
      padding: theme.spacing(4),
    },

    "& .hero-content": {
      width: "65%",
    },

    "& .rooms-grid": {
      gridTemplateColumns: "1fr 1fr",
    },

    "& .room-card": {
      gridTemplateColumns: "1fr",
    },

    "& .room-image-placeholder": {
      minHeight: "150px",
    },
  },

  [theme.breakpoints.down("sm")]: {
    "& .rooms-hero": {
      minHeight: "16rem",
      padding: theme.spacing(3),
    },

    "& .hero-content": {
      width: "100%",
    },

    "& .hero-art": {
      left: "25%",
      opacity: 0.35,
    },

    "& .rooms-grid": {
      gridTemplateColumns: "1fr",
    },

    "& .catalogue-toolbar": {
      alignItems: "stretch",
      flexDirection: "column",
    },

    "& .filter-controls": {
      width: "100%",
    },

    "& .filter-buttons": {
      width: "100%",
    },

    "& .sort-control": {
      width: "100%",
    },
  },
}));

export default RoomsStyles;
