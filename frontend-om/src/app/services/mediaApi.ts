import baseApi from "./baseApi";
import type { ApiResponse } from "../../types/api";
import type { Media, MediaQuery } from "../../types/media";

export const mediaApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMedia: builder.query<Media[], MediaQuery>({
      query: (query) => {
        let params: { resourceType: string; resourceId?: string };

        if (typeof query === "string") {
          params = { resourceType: query };
        } else {
          params = query;
        }

        return {
          url: "/media",
          params,
        };
      },
      transformResponse: (response: ApiResponse<Media[]>) => response.data,
      providesTags: ["Media"],
    }),
  }),
});

export const { useGetMediaQuery } = mediaApi;
