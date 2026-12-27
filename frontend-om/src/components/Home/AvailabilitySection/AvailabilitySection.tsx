import { useState } from "react";
import { Box, Button, MenuItem, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router";
import dayjs, { type Dayjs } from "dayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DATE_FORMAT } from "../../../constants/om.constants";
import { isValidDateRange } from "../../../utils/dateUtils";
import AvailabilitySectionStyles from "./AvailabilitySectionStyles";

const AvailabilitySection = () => {
  const navigate = useNavigate();

  const [checkInDate, setCheckInDate] = useState<Dayjs | null>(null);
  const [checkOutDate, setCheckOutDate] = useState<Dayjs | null>(null);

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
              defaultValue="all"
            >
              <MenuItem value="all">All Room Types</MenuItem>
              <MenuItem value="standard">Standard</MenuItem>
              <MenuItem value="ac">AC Room</MenuItem>
              <MenuItem value="deluxe">Deluxe</MenuItem>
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
