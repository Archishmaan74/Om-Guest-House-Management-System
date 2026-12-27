import baseApi from "./baseApi";
import type { ApiResponse } from "../../types/api";
import type { Room, RoomAvailability, RoomCategory } from "../../types/room";

export const roomsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getRoomCategories: builder.query<RoomCategory[], void>({
      query: () => "/room-categories",
      transformResponse: (response: ApiResponse<RoomCategory[]>) =>
        response.data,
      providesTags: ["Rooms"],
    }),

    getRoomCategoryById: builder.query<RoomCategory, number>({
      query: (id) => `/room-categories/${id}`,
      transformResponse: (response: ApiResponse<RoomCategory>) => response.data,
      providesTags: ["Rooms"],
    }),

    getRooms: builder.query<Room[], void>({
      query: () => "/rooms",
      transformResponse: (response: ApiResponse<Room[]>) => response.data,
      providesTags: ["Rooms"],
    }),

    getRoomById: builder.query<Room, number>({
      query: (id) => `/rooms/${id}`,
      transformResponse: (response: ApiResponse<Room>) => response.data,
      providesTags: ["Rooms"],
    }),

    getRoomAvailability: builder.query<
      RoomAvailability,
      {
        roomCategoryId: number;
        checkInDate: string;
        checkOutDate: string;
      }
    >({
      query: ({ roomCategoryId, checkInDate, checkOutDate }) => ({
        url: "/bookings/availability",
        params: {
          roomCategoryId,
          checkInDate,
          checkOutDate,
        },
      }),
      transformResponse: (response: ApiResponse<RoomAvailability>) =>
        response.data,
    }),
  }),
});

export const {
  useGetRoomCategoriesQuery,
  useGetRoomCategoryByIdQuery,
  useGetRoomsQuery,
  useGetRoomByIdQuery,
  useGetRoomAvailabilityQuery,
} = roomsApi;
