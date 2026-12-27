import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import {
  Box,
  Button,
  FormControl,
  MenuItem,
  Select,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import AcUnitOutlinedIcon from "@mui/icons-material/AcUnitOutlined";
import BathtubOutlinedIcon from "@mui/icons-material/BathtubOutlined";
import KingBedOutlinedIcon from "@mui/icons-material/KingBedOutlined";
import { useGetRoomCategoriesQuery } from "../../app/services/roomsApis";
import { useGetMediaQuery } from "../../app/services/mediaApis";
import {
  BathroomType,
  RoomFilter,
  RoomSortOption,
  RoomType,
} from "../../constants/om.constants";
import RoomCategoryCard from "../../components/Rooms/RoomCategoryCard/RoomCategoryCard";
import Loader from "../../components/Loader/Loader";
import RoomsStyles from "./RoomsStyles";
import Spacer from "../../styledUtils/Spacer";
import { isValidDateRange } from "../../utils/dateUtils";

const Rooms = () => {
  const [searchParams] = useSearchParams();

  const checkInDate = searchParams.get("checkInDate");
  const checkOutDate = searchParams.get("checkOutDate");
  const roomType = searchParams.get("roomType") ?? RoomType.ALL;

  const hasValidDateRange = isValidDateRange(checkInDate, checkOutDate);

  const {
    data: categories = [],
    isLoading: isCategoriesLoading,
    isError,
  } = useGetRoomCategoriesQuery();

  const { data: media = [], isLoading: isMediaLoading } =
    useGetMediaQuery("ROOMS");

  const heroImage = media[0]?.secureUrl;

  const [activeFilters, setActiveFilters] = useState<RoomFilter[]>(() => {
    if (roomType === RoomType.AC) {
      return [RoomFilter.AC];
    }

    if (roomType === RoomType.NON_AC) {
      return [RoomFilter.NON_AC];
    }

    if (roomType === RoomType.ATTACHED) {
      return [RoomFilter.ATTACHED];
    }

    if (roomType === RoomType.COMMON) {
      return [RoomFilter.COMMON];
    }

    return [];
  });

  const [sortBy, setSortBy] = useState<RoomSortOption>(
    RoomSortOption.PRICE_LOW,
  );

  const filteredCategories = useMemo(() => {
    return categories
      .filter((category) => {
        const hasACFilter = activeFilters.includes(RoomFilter.AC);
        const hasNonACFilter = activeFilters.includes(RoomFilter.NON_AC);

        const matchesAirConditioning =
          (!hasACFilter && !hasNonACFilter) ||
          (hasACFilter && category.airConditioned) ||
          (hasNonACFilter && !category.airConditioned);

        const hasAttachedFilter = activeFilters.includes(RoomFilter.ATTACHED);
        const hasCommonFilter = activeFilters.includes(RoomFilter.COMMON);

        const matchesBathroom =
          (!hasAttachedFilter && !hasCommonFilter) ||
          (hasAttachedFilter &&
            category.bathroomType === BathroomType.ATTACHED) ||
          (hasCommonFilter && category.bathroomType === BathroomType.COMMON);

        return matchesAirConditioning && matchesBathroom;
      })
      .sort((first, second) => {
        if (sortBy === RoomSortOption.PRICE_HIGH) {
          return second.pricePerNight - first.pricePerNight;
        }

        if (sortBy === RoomSortOption.NAME) {
          return first.name.localeCompare(second.name);
        }

        return first.pricePerNight - second.pricePerNight;
      });
  }, [categories, activeFilters, sortBy]);

  if (isCategoriesLoading || isMediaLoading) {
    return <Loader />;
  }

  if (isError) {
    return (
      <Typography color="error" align="center">
        Unable to load room categories. Please try again later.
      </Typography>
    );
  }

  return (
    <RoomsStyles heroImage={heroImage}>
      <Box component="main" className="rooms-page">
        <Box component="section" className="rooms-hero">
          <Box className="hero-content">
            <Typography className="hero-eyebrow">OUR ROOMS</Typography>

            <Typography variant="h3" className="hero-title">
              Find Your Perfect Stay
            </Typography>

            <Typography className="hero-description">
              Choose from our well-maintained room categories, designed for
              comfort, convenience, and a relaxing experience in Varanasi.
            </Typography>
          </Box>

          <Box className="hero-art" />
        </Box>

        <Spacer height={3} heightMd={3} />

        <Box component="section" className="room-catalogue">
          <Box className="catalogue-heading">
            <Typography variant="h4">Explore Our Rooms</Typography>

            <Typography color="text.secondary">
              {categories.length} room categories available for your stay
            </Typography>
          </Box>

          <Box className="catalogue-toolbar">
            <Box className="filter-controls">
              <ToggleButton
                value={RoomFilter.ALL}
                selected={activeFilters.length === 0}
                onClick={() => setActiveFilters([])}
                aria-label="Show all room categories"
                className="all-rooms-button"
              >
                All Rooms
              </ToggleButton>

              <ToggleButtonGroup
                value={activeFilters}
                onChange={(_, values: RoomFilter[]) => {
                  setActiveFilters(values);
                }}
                aria-label="Filter room categories"
                className="filter-buttons"
              >
                <ToggleButton value={RoomFilter.AC}>
                  <AcUnitOutlinedIcon />
                  AC Rooms
                </ToggleButton>

                <ToggleButton value={RoomFilter.NON_AC}>
                  Non-AC Rooms
                </ToggleButton>

                <ToggleButton value={RoomFilter.ATTACHED}>
                  <BathtubOutlinedIcon />
                  Attached Bathroom
                </ToggleButton>

                <ToggleButton value={RoomFilter.COMMON}>
                  <BathtubOutlinedIcon />
                  Common Washroom
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>

            <FormControl size="small" className="sort-control">
              <Select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value as RoomSortOption)
                }
                inputProps={{ "aria-label": "Sort room categories" }}
              >
                <MenuItem value={RoomSortOption.PRICE_LOW}>
                  Price: Low to High
                </MenuItem>

                <MenuItem value={RoomSortOption.PRICE_HIGH}>
                  Price: High to Low
                </MenuItem>

                <MenuItem value={RoomSortOption.NAME}>Name</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {filteredCategories.length > 0 ? (
            <Box className="rooms-grid">
              {filteredCategories.map((category) => (
                <RoomCategoryCard
                  key={category.id}
                  category={category}
                  checkInDate={checkInDate}
                  checkOutDate={checkOutDate}
                  hasValidDateRange={hasValidDateRange}
                />
              ))}
            </Box>
          ) : (
            <Box className="empty-state">
              <KingBedOutlinedIcon />

              <Typography variant="h6">No room categories found</Typography>

              <Typography color="text.secondary">
                Try selecting a different filter.
              </Typography>

              <Button variant="outlined" onClick={() => setActiveFilters([])}>
                Clear Filters
              </Button>
            </Box>
          )}
        </Box>
      </Box>
    </RoomsStyles>
  );
};

export default Rooms;
