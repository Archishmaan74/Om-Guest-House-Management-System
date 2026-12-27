export interface RoomCategory {
  id: number;
  name: string;
  description: string;
  totalRooms: number;
  maxOccupancy: number;
  airConditioned: boolean;
  bathroomType: string;
  pricePerNight: number;
}

export interface Room {
  id: number;
  roomNumber: string;
  name: string | null;
  available: boolean;
  amenities: string[];
  roomCategory: RoomCategory;
}

export interface RoomFilters {
  category: string;
  occupancy: string;
  airConditioned: string;
  bathroomType: string;
  priceRange: number[];
}

export interface RoomCardProps {
  room: Room;
}

export interface RoomAvailability {
  roomCategoryId: number;
  totalRooms: number;
  availableRooms: number;
  available: boolean;
}
