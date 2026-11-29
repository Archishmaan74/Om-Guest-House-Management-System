import { useState } from "react";
import { Link } from "react-router";
import {
  Box,
  Button,
  Card,
  Chip,
  IconButton,
  Typography,
} from "@mui/material";
import ArrowBackIosNewOutlinedIcon from "@mui/icons-material/ArrowBackIosNewOutlined";
import ArrowForwardIosOutlinedIcon from "@mui/icons-material/ArrowForwardIos";
import KingBedOutlinedIcon from "@mui/icons-material/KingBedOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import AcUnitOutlinedIcon from "@mui/icons-material/AcUnitOutlined";
import BathtubOutlinedIcon from "@mui/icons-material/BathtubOutlined";
import TvOutlinedIcon from "@mui/icons-material/TvOutlined";
import WifiOutlinedIcon from "@mui/icons-material/WifiOutlined";
import CoffeeMakerOutlinedIcon from "@mui/icons-material/CoffeeMakerOutlined";
import CheckroomOutlinedIcon from "@mui/icons-material/CheckroomOutlined";
import WeekendOutlinedIcon from "@mui/icons-material/WeekendOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import type { RoomCardProps } from "../../../types/room";
import { useGetMediaQuery } from "../../../app/services/mediaApis";
import RoomCardStyles from "./RoomCardStyles";

const getAmenityIcon = (amenity: string) => {
  const normalizedAmenity = amenity.toLowerCase();

  if (normalizedAmenity.includes("wifi")) {
    return <WifiOutlinedIcon />;
  }

  if (normalizedAmenity.includes("tv")) {
    return <TvOutlinedIcon />;
  }

  if (normalizedAmenity.includes("kettle")) {
    return <CoffeeMakerOutlinedIcon />;
  }

  if (normalizedAmenity.includes("wardrobe")) {
    return <CheckroomOutlinedIcon />;
  }

  if (normalizedAmenity.includes("sofa")) {
    return <WeekendOutlinedIcon />;
  }

  if (
    normalizedAmenity.includes("air conditioning") ||
    normalizedAmenity.includes("non-ac")
  ) {
    return <AcUnitOutlinedIcon />;
  }

  if (
    normalizedAmenity.includes("bathroom") ||
    normalizedAmenity.includes("washroom")
  ) {
    return <BathtubOutlinedIcon />;
  }

  return <CheckroomOutlinedIcon />;
};

const RoomCard = ({ room }: RoomCardProps) => {
  const [activeImage, setActiveImage] = useState(0);
  const { data: media = [] } = useGetMediaQuery({
    resourceType: "ROOM",
    resourceId: String(room.id),
  });

  const roomAmenities = [...(room.amenities ?? [])];
  let airConditioningAmenity = "Non-AC";

  if (room.roomCategory.airConditioned) {
    airConditioningAmenity = "Air Conditioning";
  }

  const amenities = [
    ...new Set([
      ...roomAmenities,
      airConditioningAmenity,
      room.roomCategory.bathroomType,
    ]),
  ];
  const imageCount = media.length;
  const currentImage = media[activeImage];
  const roomName = room.name || room.roomCategory.name;
  const roomImageAlt = room.name || `Room ${room.roomNumber}`;
  let availabilityColor: "success" | "default" = "default";

  if (room.available) {
    availabilityColor = "success";
  }

  let displayAvailability = "Unavailable";
  if (room.available) {
    displayAvailability = "Available";
  }

  const showPreviousImage = () => {
    setActiveImage((current) => {
      if (current === 0) {
        return Math.max(imageCount - 1, 0);
      }
      return current - 1;
    });
  };

  const showNextImage = () => {
    setActiveImage((current) => {
      if (current === imageCount - 1) {
        return 0;
      }
      return current + 1;
    });
  };

  return (
    <RoomCardStyles>
      <Card variant="outlined" className="room-card">
        <Box className="room-image">
          {currentImage && (
            <img src={currentImage.secureUrl} alt={roomImageAlt} />
          )}

          {!currentImage && (
            <Box className="room-image-placeholder">
              <KingBedOutlinedIcon />
              <Typography variant="body2">Room images coming soon</Typography>
            </Box>
          )}

          {imageCount > 1 && (
            <>
              <IconButton
                className="image-navigation previous"
                aria-label="Previous room image"
                onClick={showPreviousImage}
              >
                <ArrowBackIosNewOutlinedIcon />
              </IconButton>
              <IconButton
                className="image-navigation next"
                aria-label="Next room image"
                onClick={showNextImage}
              >
                <ArrowForwardIosOutlinedIcon />
              </IconButton>
              <Typography className="image-count">
                {activeImage + 1} / {imageCount}
              </Typography>
            </>
          )}
        </Box>

        <Box className="room-information">
          <Box className="room-title-row">
            <Chip label={`Room ${room.roomNumber}`} className="room-number" />
            <Box className="room-title">
              <Typography variant="h6">{roomName}</Typography>
              <Typography variant="body2" className="room-description">
                {room.roomCategory.description}
              </Typography>
            </Box>
          </Box>

          <Box className="room-facts">
            <Box className="room-fact">
              <PersonOutlineOutlinedIcon />
              <Typography variant="body2">
                {room.roomCategory.maxOccupancy} Guests
              </Typography>
            </Box>
            <Box className="room-fact">
              <KingBedOutlinedIcon />
              <Typography variant="body2">{room.roomCategory.name}</Typography>
            </Box>
          </Box>

          <Box className="room-amenities">
            <Typography variant="subtitle2">
              Room Facilities & Amenities:
            </Typography>
            <Box className="amenities-list">
              {amenities.map((amenity) => (
                <Box className="amenity" key={amenity}>
                  {getAmenityIcon(amenity)}
                  <Typography variant="body2">{amenity}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <Box className="room-booking">
          <Chip
            icon={<CheckCircleOutlineOutlinedIcon />}
            label={displayAvailability}
            color={availabilityColor}
            size="small"
            className="availability-chip"
          />
          <Typography variant="h5" className="room-price">
            ₹{room.roomCategory.pricePerNight.toLocaleString("en-IN")}
            <Typography component="span" variant="body2">
              {" "}/ night
            </Typography>
          </Typography>
          <Button
            component={Link}
            to={`/rooms/${room.id}`}
            variant="contained"
            endIcon={<ArrowForwardIosOutlinedIcon />}
            disabled={!room.available}
          >
            View Details
          </Button>
        </Box>
      </Card>
    </RoomCardStyles>
  );
};

export default RoomCard;
