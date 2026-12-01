import type { StoreTranslation } from "./StoreTranslation";

export interface Store{
  id: string;
  userId: string;
  logoUrl: string;
  coverImageUrl: string;
  slug: string;
  createdAt: string;
  updatedAt: string | null;
  status: number;
  storeTranslations: StoreTranslation[];
}