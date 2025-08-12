// App configuration constants
export const APP_CONFIG = {
  name: 'GlowUp Beauty',
  description: 'Your premium beauty destination',
  tagline: 'Discover Your Natural Glow',
  version: '1.0.0',
  currency: 'USD',
  currencySymbol: '$',
};

// API endpoints
export const API_ENDPOINTS = {
  auth: {
    login: '/api/auth/login',
    register: '/api/auth/register',
    logout: '/api/auth/logout',
    profile: '/api/auth/profile',
  },
  products: {
    list: '/api/products',
    details: '/api/products/:id',
    categories: '/api/categories',
    search: '/api/products/search',
  },
  cart: {
    get: '/api/cart',
    add: '/api/cart/add',
    update: '/api/cart/update',
    remove: '/api/cart/remove',
    clear: '/api/cart/clear',
  },
  orders: {
    create: '/api/orders',
    list: '/api/orders',
    details: '/api/orders/:id',
  },
};

// Beauty product categories
export const PRODUCT_CATEGORIES = [
  { id: 'makeup', name: 'Makeup', icon: '💄', description: 'Foundation, lipstick, eyeshadow, and more' },
  { id: 'skincare', name: 'Skincare', icon: '✨', description: 'Cleansers, moisturizers, serums, and treatments' },
  { id: 'haircare', name: 'Hair Care', icon: '💇‍♀️', description: 'Shampoos, conditioners, styling products' },
  { id: 'fragrance', name: 'Fragrance', icon: '🌸', description: 'Perfumes, body sprays, and scented products' },
  { id: 'tools', name: 'Beauty Tools', icon: '🖌️', description: 'Brushes, sponges, and application tools' },
  { id: 'nails', name: 'Nail Care', icon: '💅', description: 'Nail polish, treatments, and nail art' },
  { id: 'bodycare', name: 'Body Care', icon: '🧴', description: 'Lotions, scrubs, and body treatments' },
  { id: 'mens', name: 'Men\'s Grooming', icon: '🧔', description: 'Skincare and grooming for men' },
];

// UI Constants
export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

export const COLORS = {
  primary: {
    50: '#fdf2f8',
    100: '#fce7f3',
    200: '#fbcfe8',
    300: '#f9a8d4',
    400: '#f472b6',
    500: '#ec4899',
    600: '#db2777',
    700: '#be185d',
    800: '#9d174d',
    900: '#831843',
  },
  secondary: {
    50: '#f8fafc',
    100: '#f1f5f9',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    900: '#0f172a',
  },
  accent: {
    50: '#fefce8',
    100: '#fef9c3',
    200: '#fef08a',
    300: '#fde047',
    400: '#facc15',
    500: '#eab308',
    600: '#ca8a04',
    700: '#a16207',
    800: '#854d0e',
    900: '#713f12',
  },
};

// Form validation patterns
export const VALIDATION_PATTERNS = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^\+?[\d\s-()]+$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/,
};

// Local storage keys
export const STORAGE_KEYS = {
  user: 'shophub_user',
  token: 'shophub_token',
  cart: 'shophub_cart',
  wishlist: 'shophub_wishlist',
  theme: 'shophub_theme',
};

// Error messages
export const ERROR_MESSAGES = {
  network: 'Network error. Please check your connection.',
  unauthorized: 'Please log in to continue.',
  forbidden: 'You do not have permission to perform this action.',
  notFound: 'The requested resource was not found.',
  serverError: 'Server error. Please try again later.',
  validation: {
    required: 'This field is required.',
    email: 'Please enter a valid email address.',
    password: 'Password must be at least 8 characters with uppercase, lowercase, and number.',
    passwordMatch: 'Passwords do not match.',
    phone: 'Please enter a valid phone number.',
  },
};

// Success messages
export const SUCCESS_MESSAGES = {
  login: 'Successfully logged in!',
  register: 'Account created successfully!',
  logout: 'Successfully logged out!',
  productAdded: 'Product added to cart!',
  productRemoved: 'Product removed from cart!',
  orderPlaced: 'Order placed successfully!',
  profileUpdated: 'Profile updated successfully!',
};
