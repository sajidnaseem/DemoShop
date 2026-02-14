// App Constants

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const;

// Shop.app inspired color palette
export const COLORS = {
  // Primary brand colors (Shop.app uses purple/blue gradient)
  primary: '#5E17EB', // Purple - Shop.app primary
  primaryDark: '#4A12C7', // Darker purple for pressed states
  primaryLight: '#7B3FED', // Lighter purple for gradients
  secondary: '#00D4FF', // Cyan accent - Shop.app secondary
  secondaryDark: '#00B8E6',
  
  // Status colors
  success: '#00C853', // Green
  error: '#FF1744', // Red
  warning: '#FF9100', // Orange
  info: '#2196F3', // Blue
  
  // Neutral colors
  background: '#FAFAFA', // Light gray background
  surface: '#FFFFFF', // White surface
  surfaceElevated: '#FFFFFF', // Elevated surface (same for now)
  
  // Text colors
  text: '#1A1A1A', // Near black
  textSecondary: '#6B6B6B', // Medium gray
  textTertiary: '#9E9E9E', // Light gray
  textInverse: '#FFFFFF', // White text on dark
  
  // Border and divider colors
  border: '#E0E0E0', // Light border
  divider: '#F5F5F5', // Very light divider
  
  // Overlay and shadow
  overlay: 'rgba(0, 0, 0, 0.5)', // Semi-transparent overlay
  shadow: 'rgba(0, 0, 0, 0.1)', // Shadow color
  
  // Gradient colors (for banners, buttons)
  gradientStart: '#5E17EB', // Purple
  gradientEnd: '#00D4FF', // Cyan
} as const;

export const TYPOGRAPHY = {
  h1: { fontSize: 32, fontWeight: 'bold' as const },
  h2: { fontSize: 24, fontWeight: 'bold' as const },
  h3: { fontSize: 20, fontWeight: '600' as const },
  body: { fontSize: 16, fontWeight: '400' as const },
  bodyBold: { fontSize: 16, fontWeight: '600' as const },
  caption: { fontSize: 14, fontWeight: '400' as const },
  small: { fontSize: 12, fontWeight: '400' as const },
} as const;

export const TOUCH_TARGET_SIZE = {
  ios: 44,
  android: 48,
} as const;

// Product card dimensions (keep list and carousel equal)
export const PRODUCT_CARD_IMAGE_HEIGHT = 200;
// Fixed height for carousel cards so all align (fits image + 2-line title + price + button)
export const PRODUCT_CARD_FIXED_HEIGHT = 380;

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Unable to connect. Please check your internet connection.',
  FETCH_ERROR: 'Failed to load products. Please try again.',
  OFFLINE: 'You are currently offline. Showing cached data.',
  GENERIC: 'Something went wrong. Please try again.',
} as const;

