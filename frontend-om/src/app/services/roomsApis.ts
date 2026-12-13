import baseApi from "./baseApi";
import type { ApiResponse } from "../../types/api";
import type { Room, RoomCategory } from "../../types/room";
import type { ContactUsRequest } from "../../types/contact";

export const roomsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getRoomCategories: builder.query<RoomCategory[], void>({
      query: () => "/room-categories",
      transformResponse: (response: ApiResponse<RoomCategory[]>) =>
        response.data,
      providesTags: ["Rooms"],
    }),

    submitContactMessage: builder.mutation<ApiResponse<unknown>, ContactUsRequest>({
  query: (contactData) => ({
    url: "/contact",
    method: "POST",
    body: contactData,
  }),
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
  }),
});

export const {
  useGetRoomCategoriesQuery,
  useGetRoomCategoryByIdQuery,
  useGetRoomsQuery,
  useGetRoomByIdQuery,
  useSubmitContactMessageMutation,
} = roomsApi;
