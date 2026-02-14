// API Configuration

export const API_CONFIG = {
  BASE_URL: 'https://gist.githubusercontent.com',
  PRODUCTS_PATH:
    '/agorovyi/40dcd166a38b4d1e9156ad66c87111b7/raw/36f1c815dd83ed8189e55e6e6619b5d7c7c4e7d6/testProducts.json',
  TIMEOUT: 10000, // 10 seconds
  CACHE_TTL: 3600, // 1 hour in seconds
} as const;

