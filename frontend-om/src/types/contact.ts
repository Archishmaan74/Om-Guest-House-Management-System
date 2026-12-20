export interface ContactUsRequest {
  fullName: string;
  email: string;
  message: string;
}

export interface ContactUsResponse {
  id: number;
  fullName: string;
  email: string;
  message: string;
  submittedAt: string;
}