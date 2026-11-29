import { styled } from "@mui/material/styles";

const RoomCardStyles = styled("div")(({ theme }) => ({
  minWidth: 0,

  "& .room-card": {
    display: "grid",
    gridTemplateColumns: "minmax(220px, 288px) minmax(0, 1fr) 180px",
    alignItems: "stretch",
    gap: theme.spacing(2),
    padding: theme.spacing(1.25),
    borderColor: theme.palette.divider,
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.paper,
    boxShadow: theme.shadows[1],
  },

  "& .room-image": {
    position: "relative",
    minHeight: 138,
    overflow: "hidden",
    borderRadius: theme.shape.borderRadius,

    "& img": {
      display: "block",
      width: "100%",
      height: "100%",
      minHeight: 138,
      objectFit: "cover",
    },
  },

  "& .room-image-placeholder": {
    display: "flex",
    minHeight: 138,
    height: "100%",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing(1),
    backgroundColor: theme.palette.action.hover,
    color: theme.palette.text.secondary,

    "& .MuiSvgIcon-root": {
      fontSize: "2rem",
    },
  },

  "& .image-navigation": {
    position: "absolute",
    top: "50%",
    width: 30,
    height: 30,
    transform: "translateY(-50%)",
    backgroundColor: theme.palette.background.paper,
    color: theme.palette.text.primary,

    "&:hover": {
      backgroundColor: theme.palette.background.paper,
    },

    "& .MuiSvgIcon-root": {
      fontSize: "0.85rem",
    },
  },

  "& .image-navigation.previous": {
    left: theme.spacing(1),
  },

  "& .image-navigation.next": {
    right: theme.spacing(1),
  },

  "& .image-count": {
    position: "absolute",
    bottom: theme.spacing(1),
    left: theme.spacing(1),
    padding: theme.spacing(0.25, 1),
    borderRadius: theme.shape.borderRadius,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    color: "#fff",
    fontSize: "0.75rem",
  },

  "& .room-information": {
    display: "flex",
    minWidth: 0,
    flexDirection: "column",
    justifyContent: "center",
    padding: theme.spacing(0.5, 0),
  },

  "& .room-title-row": {
    display: "flex",
    alignItems: "flex-start",
    gap: theme.spacing(1.5),
  },

  "& .room-number": {
    flexShrink: 0,
    backgroundColor: theme.palette.secondary.light,
    color: theme.palette.text.primary,
    fontWeight: 600,
  },

  "& .room-title": {
    minWidth: 0,

    "& .MuiTypography-h6": {
      fontSize: "1rem",
      lineHeight: 1.3,
    },
  },

  "& .room-description": {
    marginTop: theme.spacing(0.25),
    color: theme.palette.text.secondary,
  },

  "& .room-facts": {
    display: "flex",
    flexWrap: "wrap",
    gap: theme.spacing(1.5),
    marginTop: theme.spacing(1.5),
  },

  "& .room-fact": {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(0.5),
    color: theme.palette.text.secondary,

    "& .MuiSvgIcon-root": {
      fontSize: "1.2rem",
    },
  },

  "& .room-amenities": {
    marginTop: theme.spacing(1.25),
    color: theme.palette.primary.main,
  },

  "& .amenities-list": {
    display: "flex",
    flexWrap: "wrap",
    gap: theme.spacing(1.5),
    marginTop: theme.spacing(0.5),
  },

  "& .amenity": {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(0.5),
    color: theme.palette.text.primary,

    "& .MuiSvgIcon-root": {
      fontSize: "1.1rem",
    },
  },

  "& .room-booking": {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    justifyContent: "space-between",
    padding: theme.spacing(0.5, 0.5, 0.5, 1.5),
    borderLeft: `1px solid ${theme.palette.divider}`,

    "& .MuiButton-root": {
      whiteSpace: "nowrap",
    },
  },

  "& .availability-chip": {
    alignSelf: "flex-end",
  },

  "& .room-price": {
    alignSelf: "flex-end",
    color: theme.palette.error.dark,
    fontSize: "1.35rem",
    fontWeight: 700,

    "& span": {
      color: theme.palette.text.primary,
      fontSize: "0.85rem",
      fontWeight: 500,
    },
  },

  [theme.breakpoints.down("lg")]: {
    "& .room-card": {
      gridTemplateColumns: "220px minmax(0, 1fr) 155px",
      gap: theme.spacing(1.5),
    },

    "& .room-title-row": {
      flexWrap: "wrap",
    },
  },

  [theme.breakpoints.down("md")]: {
    "& .room-card": {
      gridTemplateColumns: "200px minmax(0, 1fr)",
    },

    "& .room-booking": {
      gridColumn: "1 / -1",
      flexDirection: "row",
      alignItems: "center",
      padding: theme.spacing(1, 0, 0),
      borderLeft: 0,
      borderTop: `1px solid ${theme.palette.divider}`,
    },

    "& .availability-chip, & .room-price": {
      alignSelf: "center",
    },
  },

  [theme.breakpoints.down("sm")]: {
    "& .room-card": {
      gridTemplateColumns: "1fr",
    },

    "& .room-image": {
      minHeight: 190,
    },

    "& .room-image img": {
      minHeight: 190,
    },

    "& .room-booking": {
      flexWrap: "wrap",
      gap: theme.spacing(1),
    },
  },
}));

export default RoomCardStyles;
