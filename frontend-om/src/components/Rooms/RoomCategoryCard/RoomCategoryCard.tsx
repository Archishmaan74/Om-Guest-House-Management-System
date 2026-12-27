import {
  Box,
  Button,
  CardActions,
  CardContent,
  Typography,
} from "@mui/material";
import AcUnitOutlinedIcon from "@mui/icons-material/AcUnitOutlined";
import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined";
import BathtubOutlinedIcon from "@mui/icons-material/BathtubOutlined";
import KingBedOutlinedIcon from "@mui/icons-material/KingBedOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import { Link } from "react-router";
import { useGetRoomAvailabilityQuery } from "../../../app/services/roomsApis";
import { AppConstants } from "../../../constants/om.constants";
import type { RoomCategory } from "../../../types/room";
import RoomCategoryCardStyles from "./RoomCategoryCardStyles";

interface RoomCategoryCardProps {
  category: RoomCategory;
  checkInDate: string | null;
  checkOutDate: string | null;
  hasValidDateRange: boolean;
}

const RoomCategoryCard = ({
  category,
  checkInDate,
  checkOutDate,
  hasValidDateRange,
}: RoomCategoryCardProps) => {
  const {
    data: availability,
    isLoading,
    isFetching,
    isError,
  } = useGetRoomAvailabilityQuery(
    {
      roomCategoryId: category.id,
      checkInDate: checkInDate ?? AppConstants.EMPTY_STRING,
      checkOutDate: checkOutDate ?? AppConstants.EMPTY_STRING,
    },
    {
      skip: !hasValidDateRange,
    },
  );

  const isCheckingAvailability = isLoading || isFetching;
  const isUnavailable = availability?.availableRooms === 0;

  let availabilityMessage = AppConstants.EMPTY_STRING;

  if (isCheckingAvailability) {
    availabilityMessage = "Checking availability...";
  } else if (isError) {
    availabilityMessage = "Unable to check availability";
  } else if (isUnavailable) {
    availabilityMessage = "Unavailable at the moment";
  } else if (availability) {
    availabilityMessage = `${availability.availableRooms} rooms available`;

    if (availability.availableRooms === 1) {
      availabilityMessage = "1 room available";
    }
  }

  const isBookingDisabled =
    hasValidDateRange &&
    (isCheckingAvailability || isError || !availability || isUnavailable);

  let bookingUrl = `/booking?categoryId=${category.id}`;

  if (hasValidDateRange) {
    bookingUrl += `&checkInDate=${checkInDate}&checkOutDate=${checkOutDate}`;
  }

  let cardClassName = "room-card";

  if (isUnavailable) {
    cardClassName += " unavailable";
  }

  let availabilityColor = "text.secondary";

  if (isUnavailable || isError) {
    availabilityColor = "error";
  }

  let occupancyLabel = "Guests";

  if (category.maxOccupancy === 1) {
    occupancyLabel = "Guest";
  }

  return (
    <RoomCategoryCardStyles className={cardClassName}>
      <Box className="room-image-placeholder">
        <KingBedOutlinedIcon />
      </Box>

      <Box className="room-card-content">
        <CardContent>
          <Typography variant="h6" className="room-name">
            {category.name}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            className="room-description"
          >
            {category.description}
          </Typography>

          <Box className="room-details">
            <Box className="room-detail">
              <PersonOutlineOutlinedIcon />
              <Typography variant="body2">
                {category.maxOccupancy} {occupancyLabel}
              </Typography>
            </Box>

            {category.airConditioned && (
              <Box className="room-detail">
                <AcUnitOutlinedIcon />
                <Typography variant="body2">AC</Typography>
              </Box>
            )}

            <Box className="room-detail">
              <BathtubOutlinedIcon />
              <Typography variant="body2">{category.bathroomType}</Typography>
            </Box>
          </Box>

          {hasValidDateRange && (
            <Typography
              variant="body2"
              className="availability-status"
              color={availabilityColor}
            >
              {availabilityMessage}
            </Typography>
          )}
        </CardContent>

        <CardActions className="room-card-actions">
          <Box className="room-price">
            <Typography variant="h6">
              ₹{category.pricePerNight.toLocaleString("en-IN")}
            </Typography>

            <Typography variant="caption" color="text.secondary">
              per night
            </Typography>
          </Box>

          <Button
            component={Link}
            to={bookingUrl}
            variant="contained"
            endIcon={<ArrowForwardOutlinedIcon />}
            disabled={isBookingDisabled}
          >
            Book Now
          </Button>
        </CardActions>
      </Box>
    </RoomCategoryCardStyles>
  );
};

export default RoomCategoryCard;
