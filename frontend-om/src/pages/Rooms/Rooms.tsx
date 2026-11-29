import { useEffect, useState } from "react";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Slider,
  Typography,
} from "@mui/material";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import {
  useGetRoomsQuery,
  useGetRoomCategoriesQuery,
} from "../../app/services/roomsApis";
import RoomCard from "../../components/Rooms/RoomCard/RoomCard";
import Loader from "../../components/Loader/Loader";
import RoomsStyles from "./RoomsStyles";
import type { RoomFilters } from "../../types/room";

const createDefaultFilters = (minimumPrice: number, maximumPrice: number): RoomFilters => ({
  category: "all",
  occupancy: "all",
  airConditioned: "all",
  bathroomType: "all",
  priceRange: [minimumPrice, maximumPrice],
});

const Rooms = () => {
  const { data: rooms = [], isLoading } = useGetRoomsQuery();
  const { data: categories = [] } = useGetRoomCategoriesQuery();

  const roomPrices = rooms.map((room) => room.roomCategory.pricePerNight);
  let minimumPrice = 0;
  let maximumPrice = 0;

  if (roomPrices.length > 0) {
    minimumPrice = Math.min(...roomPrices);
    maximumPrice = Math.max(...roomPrices);
  }

  const [filters, setFilters] = useState<RoomFilters>(() =>
    createDefaultFilters(minimumPrice, maximumPrice),
  );
  const [appliedFilters, setAppliedFilters] = useState<RoomFilters>(() =>
    createDefaultFilters(minimumPrice, maximumPrice),
  );
  const [sortBy, setSortBy] = useState("roomNumber");

  useEffect(() => {
    const priceRange = [minimumPrice, maximumPrice];
    setFilters((current) => ({ ...current, priceRange }));
    setAppliedFilters((current) => ({ ...current, priceRange }));
  }, [minimumPrice, maximumPrice]);

  const updateFilter = (key: keyof RoomFilters, value: string | number[]) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const clearFilters = () => {
    const defaultFilters = createDefaultFilters(minimumPrice, maximumPrice);
    setFilters(defaultFilters);
    setAppliedFilters(defaultFilters);
  };

  const filteredRooms = rooms
    .filter((room) => {
      const categoryMatches =
        appliedFilters.category === "all" ||
        String(room.roomCategory.id) === appliedFilters.category;
      const occupancyMatches =
        appliedFilters.occupancy === "all" ||
        room.roomCategory.maxOccupancy >= Number(appliedFilters.occupancy);
      const airConditioningMatches =
        appliedFilters.airConditioned === "all" ||
        String(room.roomCategory.airConditioned) === appliedFilters.airConditioned;
      const bathroomMatches =
        appliedFilters.bathroomType === "all" ||
        room.roomCategory.bathroomType === appliedFilters.bathroomType;
      const price = room.roomCategory.pricePerNight;
      const priceMatches =
        price >= appliedFilters.priceRange[0] &&
        price <= appliedFilters.priceRange[1];

      return (
        categoryMatches &&
        occupancyMatches &&
        airConditioningMatches &&
        bathroomMatches &&
        priceMatches
      );
    })
    .sort((firstRoom, secondRoom) => {
      const firstPrice = firstRoom.roomCategory.pricePerNight;
      const secondPrice = secondRoom.roomCategory.pricePerNight;

      if (sortBy === "priceLow") {
        return firstPrice - secondPrice;
      }

      if (sortBy === "priceHigh") {
        return secondPrice - firstPrice;
      }

      if (sortBy === "roomNumberDesc") {
        return secondRoom.roomNumber.localeCompare(
          firstRoom.roomNumber,
          undefined,
          { numeric: true },
        );
      }

      return firstRoom.roomNumber.localeCompare(
        secondRoom.roomNumber,
        undefined,
        { numeric: true },
      );
    });

  if (isLoading) {
    return <Loader />;
  }

  let firstDisplayedRoom = 0;
  if (filteredRooms.length > 0) {
    firstDisplayedRoom = 1;
  }

  const bathroomTypes = [
    ...new Set(categories.map((category) => category.bathroomType)),
  ];
  const sliderMaximum = Math.max(maximumPrice, minimumPrice + 1);

  return (
    <RoomsStyles>
      <Box component="section" className="rooms-page">
        <Box className="page-heading">
          <Typography variant="h4">Explore Our Rooms</Typography>
          <Typography variant="body1" className="section-description">
            Browse all {rooms.length} well-maintained rooms at OM Guest House.
            Find the perfect room for your stay.
          </Typography>
        </Box>

        <Box className="rooms-content">
          <Box component="aside" className="filters-panel">
            <Box className="filters-heading">
              <FilterAltOutlinedIcon />
              <Typography variant="h6">Filter Rooms</Typography>
            </Box>

            <Box className="filter-fields">
              <FormControl fullWidth size="small">
                <InputLabel id="room-category-label">Room Category</InputLabel>
                <Select
                  labelId="room-category-label"
                  value={filters.category}
                  label="Room Category"
                  onChange={(event) =>
                    updateFilter("category", event.target.value)
                  }
                >
                  <MenuItem value="all">All Categories</MenuItem>
                  {categories.map((category) => (
                    <MenuItem key={category.id} value={String(category.id)}>
                      {category.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth size="small">
                <InputLabel id="room-occupancy-label">Occupancy</InputLabel>
                <Select
                  labelId="room-occupancy-label"
                  value={filters.occupancy}
                  label="Occupancy"
                  onChange={(event) =>
                    updateFilter("occupancy", event.target.value)
                  }
                >
                  <MenuItem value="all">Any Guests</MenuItem>
                  {[1, 2, 3, 4, 5, 6].map((guests) => (
                    <MenuItem key={guests} value={String(guests)}>
                      {guests}+ Guests
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth size="small">
                <InputLabel id="room-ac-label">AC (Air Conditioned)</InputLabel>
                <Select
                  labelId="room-ac-label"
                  value={filters.airConditioned}
                  label="AC (Air Conditioned)"
                  onChange={(event) =>
                    updateFilter("airConditioned", event.target.value)
                  }
                >
                  <MenuItem value="all">All Rooms</MenuItem>
                  <MenuItem value="true">AC Only</MenuItem>
                  <MenuItem value="false">Non-AC</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth size="small">
                <InputLabel id="room-bathroom-label">Bathroom Type</InputLabel>
                <Select
                  labelId="room-bathroom-label"
                  value={filters.bathroomType}
                  label="Bathroom Type"
                  onChange={(event) =>
                    updateFilter("bathroomType", event.target.value)
                  }
                >
                  <MenuItem value="all">Any Bathroom</MenuItem>
                  {bathroomTypes.map((bathroom) => (
                    <MenuItem key={bathroom} value={bathroom}>
                      {bathroom}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Box className="price-filter">
                <Typography variant="subtitle2">Price Range</Typography>
                <Typography variant="body2" className="price-range-label">
                  ₹{filters.priceRange[0].toLocaleString("en-IN")} – ₹
                  {filters.priceRange[1].toLocaleString("en-IN")} / night
                </Typography>
                <Slider
                  value={filters.priceRange}
                  min={minimumPrice}
                  max={sliderMaximum}
                  onChange={(_, value) =>
                    updateFilter("priceRange", value as number[])
                  }
                  valueLabelDisplay="auto"
                  disableSwap
                />
                <Box className="price-range-values">
                  <Typography variant="caption">
                    ₹{minimumPrice.toLocaleString("en-IN")}
                  </Typography>
                  <Typography variant="caption">
                    ₹{maximumPrice.toLocaleString("en-IN")}
                  </Typography>
                </Box>
              </Box>

              <Button
                variant="contained"
                startIcon={<FilterAltOutlinedIcon />}
                onClick={() => setAppliedFilters(filters)}
                fullWidth
              >
                Apply Filters
              </Button>
              <Button variant="outlined" onClick={clearFilters} fullWidth>
                Clear Filters
              </Button>
            </Box>
          </Box>

          <Box className="room-results">
            <Box className="results-toolbar">
              <Typography variant="body2">
                Showing {firstDisplayedRoom} – {filteredRooms.length} of{" "}
                {rooms.length} rooms
              </Typography>
              <FormControl size="small" className="sort-control">
                <InputLabel id="room-sort-label">Sort by</InputLabel>
                <Select
                  labelId="room-sort-label"
                  value={sortBy}
                  label="Sort by"
                  onChange={(event) => setSortBy(event.target.value)}
                >
                  <MenuItem value="roomNumber">Room Number (A – Z)</MenuItem>
                  <MenuItem value="roomNumberDesc">Room Number (Z – A)</MenuItem>
                  <MenuItem value="priceLow">Price (Low to High)</MenuItem>
                  <MenuItem value="priceHigh">Price (High to Low)</MenuItem>
                </Select>
              </FormControl>
            </Box>

            {filteredRooms.length > 0 && (
              <Box className="rooms-list">
                {filteredRooms.map((room) => (
                  <RoomCard key={room.id} room={room} />
                ))}
              </Box>
            )}

            {filteredRooms.length === 0 && (
              <Typography className="empty-message">
                No rooms match the selected filters.
              </Typography>
            )}
          </Box>
        </Box>
      </Box>
    </RoomsStyles>
  );
};

export default Rooms;
