// Shopify Storefront API Type Definitions

export interface Price {
  amount: string;
  currencyCode: string;
}

export interface PriceRange {
  minVariantPrice: Price;
  maxVariantPrice: Price;
}

export interface CompareAtPriceRange {
  minVariantPrice: Price;
  maxVariantPrice: Price;
}

export interface ProductImage {
  id: string;
  url: string;
  altText?: string | null;
  width?: number;
  height?: number;
}

export interface ProductOption {
  id: string;
  name: string;
  values: string[];
}

export interface SelectedOption {
  name: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  title: string;
  quantityAvailable: number;
  availableForSale: boolean;
  currentlyNotInStock: boolean;
  price: Price;
  compareAtPrice?: Price | null;
  sku?: string | null;
  selectedOptions: SelectedOption[];
  image?: ProductImage | null;
  product?: {
    id: string;
    handle: string;
    options: ProductOption[];
  };
}

export interface Product {
  id: string;
  title: string;
  description: string;
  descriptionHtml: string;
  availableForSale: boolean;
  handle: string;
  productType: string;
  tags: string[];
  vendor: string;
  priceRange: PriceRange;
  compareAtPriceRange?: CompareAtPriceRange | null;
  images: ProductImage[];
  options: ProductOption[];
  requiresSellingPlan: boolean;
  onlineStoreUrl?: string | null;
  media?: Array<{
    mediaContentType: string;
    image?: ProductImage | null;
  }>;
  variants: ProductVariant[];
  metafields: unknown[];
  collections?: string[];
}

export interface CartItem {
  id: string; // variant ID
  productId: string;
  variant: ProductVariant;
  quantity: number;
  selectedOptions: SelectedOption[];
  price: Price;
  image?: ProductImage | null;
  productTitle: string;
  variantTitle: string;
}

export interface CartState {
  items: CartItem[];
}

export type RootStackParamList = {
  MainTabs:
    | undefined
    | { screen: keyof BottomTabParamList; params?: undefined };
  Products: undefined;
  Cart: undefined;
  Profile: undefined;
  ProductDetail: {
    productId: string;
    productHandle?: string;
  };
};

export type BottomTabParamList = {
  Home: undefined;
  Products: undefined;
  Cart: undefined;
  Profile: undefined;
};

export type DrawerParamList = {
  MainTabs: undefined;
  Products: undefined;
  Cart: undefined;
  Profile: undefined;
};

