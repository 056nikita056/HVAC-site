import { StockStatus, WinterMode } from '@repo/database';

export class ProductCardDto {
  id!: string;
  slug!: string;
  name!: string;
  brandName!: string;
  categorySlug!: string;
  mainImageUrl!: string | null;
  price!: number;
  priceWithInstall!: number;
  oldPrice!: number | null;
  stockStatus!: StockStatus;
  isPopular!: boolean;
  winterMode!: WinterMode;
  isInverter!: boolean;
  noiseDb!: number | null;
  areaMin!: number | null;
  areaMax!: number | null;
  badges!: string[];
}

