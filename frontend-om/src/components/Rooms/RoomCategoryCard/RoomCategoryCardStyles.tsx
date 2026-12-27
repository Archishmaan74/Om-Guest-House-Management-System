import { Card } from "@mui/material";
import { styled } from "@mui/material/styles";

const RoomCategoryCardStyles = styled(Card)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "1fr 1.1fr",
  minWidth: 0,
  overflow: "hidden",
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[1],
  backgroundColor: theme.palette.background.paper,

  "&.unavailable": {
    backgroundColor: theme.palette.action.disabledBackground,
    opacity: 0.65,

    "& .room-image-placeholder": {
      filter: "grayscale(1)",
    },

    "& .room-name, & .room-description, & .room-detail": {
      color: theme.palette.text.disabled,
    },

    "& .room-price .MuiTypography-h6": {
      color: theme.palette.text.disabled,
    },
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

  "& .MuiCardContent-root": {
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

  "& .availability-status": {
    marginTop: theme.spacing(1.5),
    fontWeight: 600,
  },

  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "1fr",

    "& .room-image-placeholder": {
      minHeight: "150px",
    },
  },
}));

export default RoomCategoryCardStyles;
