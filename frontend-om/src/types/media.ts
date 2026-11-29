export interface Media {
  id: number;
  publicId: string;
  secureUrl: string;
  resourceType: string;
  resourceId?: string;
  createdAt: string;
}

export type MediaQuery = string | {
  resourceType: string;
  resourceId?: string;
};
