import { useState } from "react";
import { Box, Button, MenuItem, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router";
import dayjs, { type Dayjs } from "dayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DATE_FORMAT, RoomType } from "../../../constants/om.constants";
import { isValidDateRange } from "../../../utils/dateUtils";
import AvailabilitySectionStyles from "./AvailabilitySectionStyles";

const AvailabilitySection = () => {
  const navigate = useNavigate();

  const [checkInDate, setCheckInDate] = useState<Dayjs | null>(null);
  const [checkOutDate, setCheckOutDate] = useState<Dayjs | null>(null);
  const [roomType, setRoomType] = useState<RoomType>(RoomType.ALL);

  const handleCheckInChange = (date: Dayjs | null) => {
    setCheckInDate(date);

    if (date && checkOutDate && !checkOutDate.isAfter(date, "day")) {
      setCheckOutDate(null);
    }
  };

  const formattedCheckInDate = checkInDate?.format(DATE_FORMAT) ?? null;
  const formattedCheckOutDate = checkOutDate?.format(DATE_FORMAT) ?? null;

  const hasValidDates = isValidDateRange(
    formattedCheckInDate,
    formattedCheckOutDate,
  );

  const handleSearch = () => {
    if (!hasValidDates || !checkInDate || !checkOutDate) {
      return;
    }

    const searchParams = new URLSearchParams();

    searchParams.set("checkInDate", checkInDate.format(DATE_FORMAT));
    searchParams.set("checkOutDate", checkOutDate.format(DATE_FORMAT));
    searchParams.set("roomType", roomType);

    navigate(`/rooms?${searchParams.toString()}`);
  };

  let checkOutMinDate = dayjs().add(1, "day");

  if (checkInDate) {
    checkOutMinDate = checkInDate.add(1, "day");
  }

  return (
    <AvailabilitySectionStyles>
      <Box component="section" className="availability-section">
        <Box className="availability-heading">
          <Typography variant="h6">Check Room Availability</Typography>

          <Typography variant="body2" className="availability-description">
            Select your dates and find the best room for your stay
          </Typography>
        </Box>

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Box className="availability-panel">
            <DatePicker
              label="Check-in Date"
              value={checkInDate}
              onChange={handleCheckInChange}
              minDate={dayjs()}
              slotProps={{ textField: { name: "checkIn" } }}
            />

            <DatePicker
              label="Check-out Date"
              value={checkOutDate}
              onChange={setCheckOutDate}
              minDate={checkOutMinDate}
              slotProps={{ textField: { name: "checkOut" } }}
            />

            <TextField label="Guests" name="guests" select defaultValue="2">
              <MenuItem value="1">1 Guest</MenuItem>
              <MenuItem value="2">2 Guests</MenuItem>
              <MenuItem value="3">3 Guests</MenuItem>
              <MenuItem value="4">4 Guests</MenuItem>
              <MenuItem value="5">5+ Guests</MenuItem>
            </TextField>

            <TextField
              label="Room Type (Optional)"
              name="roomType"
              select
              value={roomType}
              onChange={(event) => setRoomType(event.target.value as RoomType)}
            >
              <MenuItem value={RoomType.ALL}>All Rooms</MenuItem>
              <MenuItem value={RoomType.AC}>AC Rooms</MenuItem>
              <MenuItem value={RoomType.NON_AC}>Non-AC Rooms</MenuItem>
              <MenuItem value={RoomType.ATTACHED}>Attached Bathroom</MenuItem>
              <MenuItem value={RoomType.COMMON}>Common Washroom</MenuItem>
            </TextField>

            <Button
              variant="contained"
              onClick={handleSearch}
              disabled={!hasValidDates}
            >
              Search Rooms
            </Button>
          </Box>
        </LocalizationProvider>
      </Box>
    </AvailabilitySectionStyles>
  );
};

export default AvailabilitySection;
