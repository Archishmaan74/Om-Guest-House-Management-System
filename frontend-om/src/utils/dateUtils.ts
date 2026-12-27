import dayjs from "dayjs";
import { DATE_FORMAT } from "../constants/om.constants";

export const isValidDateRange = (
  checkInDate: string | null,
  checkOutDate: string | null,
): boolean => {
  if (!checkInDate || !checkOutDate) {
    return false;
  }

  const checkIn = dayjs(checkInDate);
  const checkOut = dayjs(checkOutDate);

  if (!checkIn.isValid() || !checkOut.isValid()) {
    return false;
  }

  if (
    checkIn.format(DATE_FORMAT) !== checkInDate ||
    checkOut.format(DATE_FORMAT) !== checkOutDate
  ) {
    return false;
  }

  if (checkIn.isBefore(dayjs(), "day")) {
    return false;
  }

  if (!checkOut.isAfter(checkIn, "day")) {
    return false;
  }

  return true;
};
