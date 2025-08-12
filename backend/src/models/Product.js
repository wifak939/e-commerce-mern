const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a product name'],
    trim: true,
    maxlength: [100, 'Product name cannot be more than 100 characters'],
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    maxlength: [1000, 'Description cannot be more than 1000 characters'],
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
    min: [0, 'Price cannot be negative'],
  },
  originalPrice: {
    type: Number,
    default: null,
    min: [0, 'Original price cannot be negative'],
  },
  category: {
    type: mongoose.Schema.ObjectId,
    ref: 'Category',
    required: [true, 'Please add a category'],
  },
  brand: {
    type: String,
    required: [true, 'Please add a brand'],
    trim: true,
  },
  images: [{
    url: {
      type: String,
      required: true,
    },
    alt: {
      type: String,
      default: '',
    },
    isPrimary: {
      type: Boolean,
      default: false,
    },
  }],
  stock: {
    type: Number,
    required: [true, 'Please add stock quantity'],
    min: [0, 'Stock cannot be negative'],
    default: 0,
  },
  inStock: {
    type: Boolean,
    default: true,
  },
  // Beauty-specific fields
  shades: [{
    name: String,
    color: String, // Hex color code
    image: String,
  }],
  skinTypes: [{
    type: String,
    enum: ['All Skin Types', 'Normal', 'Dry', 'Oily', 'Combination', 'Sensitive', 'Mature Skin', 'Acne-Prone'],
  }],
  ingredients: [{
    name: String,
    description: String,
  }],
  size: {
    value: String,
    unit: String, // ml, g, oz, etc.
  },
  features: [String],
  tags: [String],
  // SEO fields
  slug: {
    type: String,
    unique: true,
  },
  metaTitle: String,
  metaDescription: String,
  // Product status
  isActive: {
    type: Boolean,
    default: true,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  // Ratings and reviews
  averageRating: {
    type: Number,
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating must can not be more than 5'],
    default: 0,
  },
  numReviews: {
    type: Number,
    default: 0,
  },
  // Additional product details
  howToUse: String,
  benefits: [String],
  warnings: [String],
  // Inventory tracking
  lowStockThreshold: {
    type: Number,
    default: 10,
  },
  // Pricing history for analytics
  priceHistory: [{
    price: Number,
    date: {
      type: Date,
      default: Date.now,
    },
  }],
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Create product slug from name
productSchema.pre('save', function(next) {
  if (this.isModified('name')) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-zA-Z0-9 ]/g, '')
      .replace(/\s+/g, '-');
  }
  next();
});

// Update inStock based on stock quantity
productSchema.pre('save', function(next) {
  this.inStock = this.stock > 0;
  next();
});

// Calculate discount percentage
productSchema.virtual('discountPercentage').get(function() {
  if (this.originalPrice && this.originalPrice > this.price) {
    return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
  }
  return 0;
});

// Check if product is on sale
productSchema.virtual('isOnSale').get(function() {
  return this.originalPrice && this.originalPrice > this.price;
});

// Get primary image
productSchema.virtual('primaryImage').get(function() {
  const primary = this.images.find(img => img.isPrimary);
  return primary ? primary.url : (this.images[0] ? this.images[0].url : null);
});

// Indexes for better query performance
productSchema.index({ name: 'text', description: 'text', brand: 'text' });
productSchema.index({ category: 1 });
productSchema.index({ price: 1 });
productSchema.index({ averageRating: -1 });
productSchema.index({ createdAt: -1 });
productSchema.index({ slug: 1 });
productSchema.index({ isActive: 1, inStock: 1 });

module.exports = mongoose.model('Product', productSchema);
