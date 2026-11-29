import { styled } from "@mui/material/styles";

const RoomsStyles = styled("div")(({ theme }) => ({
  width: "100%",
  minWidth: 0,

  "& .rooms-page": {
    marginTop: theme.spacing(-3),
    padding: theme.spacing(0, 0, 3),
  },

  "& .page-heading": {
    marginBottom: theme.spacing(3),

    "& .eyebrow": {
      color: theme.palette.primary.main,
      fontWeight: 700,
    },

    "& .MuiTypography-h4": {
      marginTop: theme.spacing(0.5),
      color: theme.palette.primary.main,
      fontWeight: 700,
    },
  },

  "& .section-description": {
    marginTop: theme.spacing(0.5),
    color: theme.palette.text.secondary,
  },

  "& .rooms-content": {
    display: "grid",
    gridTemplateColumns: "260px minmax(0, 1fr)",
    alignItems: "start",
    gap: theme.spacing(2),
  },

  "& .filters-panel": {
    overflow: "hidden",
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.paper,
    boxShadow: theme.shadows[1],
  },

  "& .filters-heading": {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(1),
    padding: theme.spacing(1.5, 2),
    borderBottom: `1px solid ${theme.palette.divider}`,
    color: theme.palette.primary.main,

    "& .MuiTypography-root": {
      fontSize: "1rem",
      fontWeight: 700,
    },
  },

  "& .filter-fields": {
    display: "flex",
    flexDirection: "column",
    gap: theme.spacing(2),
    padding: theme.spacing(2),

    "& .MuiInputLabel-root": {
      color: theme.palette.text.primary,
    },

    "& .MuiOutlinedInput-root": {
      backgroundColor: theme.palette.background.paper,
    },
  },

  "& .price-filter": {
    padding: theme.spacing(0.5, 0),

    "& .price-range-label": {
      marginTop: theme.spacing(1),
      color: theme.palette.text.secondary,
    },

    "& .MuiSlider-root": {
      margin: theme.spacing(1, 0, 0.5),
      color: theme.palette.primary.main,
    },
  },

  "& .price-range-values": {
    display: "flex",
    justifyContent: "space-between",
    color: theme.palette.text.secondary,
  },

  "& .room-results": {
    minWidth: 0,
  },

  "& .results-toolbar": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.spacing(2),
    marginBottom: theme.spacing(1.5),
    color: theme.palette.text.secondary,
  },

  "& .sort-control": {
    minWidth: 210,
    backgroundColor: theme.palette.background.paper,
  },

  "& .rooms-list": {
    display: "flex",
    flexDirection: "column",
    gap: theme.spacing(1.5),
  },

  "& .empty-message": {
    padding: theme.spacing(4),
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
    color: theme.palette.text.secondary,
    textAlign: "center",
  },

  [theme.breakpoints.down("lg")]: {
    "& .rooms-content": {
      gridTemplateColumns: "230px minmax(0, 1fr)",
    },
  },

  [theme.breakpoints.down("md")]: {
    "& .rooms-content": {
      gridTemplateColumns: "1fr",
    },

    "& .filter-fields": {
      display: "grid",
      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    },
  },

  [theme.breakpoints.down("sm")]: {
    "& .filter-fields": {
      gridTemplateColumns: "1fr",
    },

    "& .results-toolbar": {
      alignItems: "stretch",
      flexDirection: "column",
    },

    "& .sort-control": {
      width: "100%",
    },
  },
}));

export default RoomsStyles;
