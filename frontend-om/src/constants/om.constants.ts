export const AppConstants = {
  EMPTY_STRING: "" as string,
  AUTH_TOKEN_KEY: "om_guest_house_token",
} as const;

export const RoomFilter = {
  ALL: "all",
  AC: "ac",
  NON_AC: "nonAc",
  ATTACHED: "attached",
  COMMON: "common",
} as const;

export type RoomFilter = (typeof RoomFilter)[keyof typeof RoomFilter];

export const BathroomType = {
  ATTACHED: "Attached Bathroom",
  COMMON: "Common Washroom",
} as const;

export type BathroomType = (typeof BathroomType)[keyof typeof BathroomType];

export const RoomSortOption = {
  PRICE_LOW: "priceLow",
  PRICE_HIGH: "priceHigh",
  NAME: "name",
} as const;

export type RoomSortOption =
  (typeof RoomSortOption)[keyof typeof RoomSortOption];

export const DATE_FORMAT = "YYYY-MM-DD";

export const RoomType = {
  ALL: "all",
  AC: "ac",
  NON_AC: "nonAc",
  ATTACHED: "attached",
  COMMON: "common",
} as const;

export type RoomType = (typeof RoomType)[keyof typeof RoomType];
