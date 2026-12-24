import baseApi from "./baseApi";
import type { ApiResponse } from "../../types/api";
import type {
  ContactUsRequest,
  ContactUsResponse,
} from "../../types/contact";

export const contactUsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    submitContactMessage: builder.mutation<
      ApiResponse<ContactUsResponse>,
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