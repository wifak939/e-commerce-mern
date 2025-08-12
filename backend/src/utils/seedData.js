const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');

// Connect to database
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/glowup-beauty');
    console.log('MongoDB Connected for seeding...');
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

// Sample data
const categories = [
  {
    name: 'Makeup',
    description: 'Foundation, lipstick, eyeshadow, and more',
    icon: '💄',
    sortOrder: 1,
  },
  {
    name: 'Skincare',
    description: 'Cleansers, moisturizers, serums, and treatments',
    icon: '✨',
    sortOrder: 2,
  },
  {
    name: 'Hair Care',
    description: 'Shampoos, conditioners, styling products',
    icon: '💇‍♀️',
    sortOrder: 3,
  },
  {
    name: 'Fragrance',
    description: 'Perfumes, body sprays, and scented products',
    icon: '🌸',
    sortOrder: 4,
  },
  {
    name: 'Beauty Tools',
    description: 'Brushes, sponges, and application tools',
    icon: '🖌️',
    sortOrder: 5,
  },
  {
    name: 'Nail Care',
    description: 'Nail polish, treatments, and nail art',
    icon: '💅',
    sortOrder: 6,
  },
];

const users = [
  {
    name: 'Admin User',
    email: 'admin@glowupbeauty.com',
    password: 'admin123',
    role: 'admin',
    isEmailVerified: true,
  },
  {
    name: 'Demo User',
    email: 'demo@example.com',
    password: 'password123',
    role: 'user',
    isEmailVerified: true,
    beautyProfile: {
      skinType: 'Combination',
      skinTone: 'Medium',
      beautyGoals: ['Hydration', 'Anti-Aging'],
    },
  },
];

const getProducts = (categoryIds) => [
  {
    name: 'Radiant Glow Foundation',
    description: 'Full coverage liquid foundation with SPF 30 that provides a natural, radiant finish for up to 24 hours.',
    price: 42.00,
    originalPrice: 52.00,
    category: categoryIds[0], // Makeup
    brand: 'GlowUp Beauty',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&h=500&fit=crop',
        alt: 'Radiant Glow Foundation',
        isPrimary: true,
      },
    ],
    stock: 45,
    shades: [
      { name: 'Fair', color: '#F5DEB3' },
      { name: 'Light', color: '#E6C2A6' },
      { name: 'Medium', color: '#D4A574' },
      { name: 'Tan', color: '#C19A6B' },
      { name: 'Deep', color: '#8B4513' },
    ],
    skinTypes: ['All Skin Types'],
    ingredients: [
      { name: 'Hyaluronic Acid', description: 'Provides hydration' },
      { name: 'Vitamin E', description: 'Antioxidant protection' },
      { name: 'Titanium Dioxide', description: 'SPF protection' },
    ],
    features: ['Full Coverage', 'SPF 30', '24h Wear', 'Buildable'],
    tags: ['makeup', 'foundation', 'coverage', 'spf'],
    isFeatured: true,
    averageRating: 4.7,
    numReviews: 342,
  },
  {
    name: 'Vitamin C Brightening Serum',
    description: 'Powerful antioxidant serum with 20% Vitamin C that brightens skin and reduces dark spots.',
    price: 68.00,
    originalPrice: 85.00,
    category: categoryIds[1], // Skincare
    brand: 'GlowUp Beauty',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=500&fit=crop',
        alt: 'Vitamin C Serum',
        isPrimary: true,
      },
    ],
    stock: 32,
    skinTypes: ['All Skin Types', 'Dull Skin'],
    ingredients: [
      { name: 'Vitamin C', description: '20% L-Ascorbic Acid for brightening' },
      { name: 'Hyaluronic Acid', description: 'Hydration and plumping' },
      { name: 'Vitamin E', description: 'Antioxidant support' },
    ],
    size: { value: '30', unit: 'ml' },
    features: ['20% Vitamin C', 'Brightening', 'Anti-Aging', 'Antioxidant'],
    tags: ['skincare', 'serum', 'vitamin-c', 'brightening'],
    isFeatured: true,
    averageRating: 4.8,
    numReviews: 567,
  },
  {
    name: 'Velvet Matte Lipstick',
    description: 'Long-wearing matte lipstick with intense color payoff and comfortable, non-drying formula.',
    price: 24.00,
    originalPrice: 32.00,
    category: categoryIds[0], // Makeup
    brand: 'GlowUp Beauty',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&h=500&fit=crop',
        alt: 'Velvet Matte Lipstick',
        isPrimary: true,
      },
    ],
    stock: 67,
    shades: [
      { name: 'Ruby Red', color: '#DC143C' },
      { name: 'Berry Crush', color: '#8B008B' },
      { name: 'Nude Rose', color: '#D2B48C' },
      { name: 'Coral Sunset', color: '#FF7F50' },
      { name: 'Deep Plum', color: '#663399' },
    ],
    features: ['Matte Finish', 'Long-Wearing', 'Intense Color', 'Non-Drying'],
    tags: ['makeup', 'lipstick', 'matte', 'long-wearing'],
    isFeatured: true,
    averageRating: 4.6,
    numReviews: 289,
  },
  {
    name: 'Professional Makeup Brush Set',
    description: 'Complete 12-piece makeup brush set with synthetic bristles and rose gold handles.',
    price: 78.00,
    originalPrice: 98.00,
    category: categoryIds[4], // Beauty Tools
    brand: 'GlowUp Beauty',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&h=500&fit=crop',
        alt: 'Makeup Brush Set',
        isPrimary: true,
      },
    ],
    stock: 35,
    features: ['12-Piece Set', 'Synthetic Bristles', 'Rose Gold', 'Professional'],
    tags: ['tools', 'brushes', 'makeup', 'professional'],
    averageRating: 4.7,
    numReviews: 234,
  },
];

// Seed function
const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});

    // Create categories
    console.log('Creating categories...');
    const createdCategories = await Category.insertMany(categories);
    const categoryIds = createdCategories.map(cat => cat._id);

    // Create users
    console.log('Creating users...');
    await User.insertMany(users);

    // Create products
    console.log('Creating products...');
    const products = getProducts(categoryIds);
    await Product.insertMany(products);

    console.log('✅ Database seeded successfully!');
    console.log(`Created ${createdCategories.length} categories`);
    console.log(`Created ${users.length} users`);
    console.log(`Created ${products.length} products`);
    
    console.log('\n📧 Login credentials:');
    console.log('Admin: admin@glowupbeauty.com / admin123');
    console.log('Demo User: demo@example.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeder
if (require.main === module) {
  seedData();
}

module.exports = seedData;
