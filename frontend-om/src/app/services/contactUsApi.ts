import baseApi from "./baseApi";
import type { ApiResponse } from "../../types/api";
import type { ContactUsRequest } from "../../types/contact";

export const contactUsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    submitContactMessage: builder.mutation<
      ApiResponse<unknown>,
      ContactUsRequest
    >({
      query: (contactData) => ({
        url: "/contact",
        method: "POST",
        body: contactData,
      }),
    }),
  }),
});

export const { useSubmitContactMessageMutation } = contactUsApi;