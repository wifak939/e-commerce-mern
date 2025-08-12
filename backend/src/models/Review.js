const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a review title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters'],
  },
  comment: {
    type: String,
    required: [true, 'Please add a comment'],
    maxlength: [1000, 'Comment cannot be more than 1000 characters'],
  },
  rating: {
    type: Number,
    required: [true, 'Please add a rating between 1 and 5'],
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot be more than 5'],
  },
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  product: {
    type: mongoose.Schema.ObjectId,
    ref: 'Product',
    required: true,
  },
  // Verification status
  isVerifiedPurchase: {
    type: Boolean,
    default: false,
  },
  order: {
    type: mongoose.Schema.ObjectId,
    ref: 'Order',
    default: null,
  },
  // Review helpfulness
  helpfulVotes: {
    type: Number,
    default: 0,
  },
  totalVotes: {
    type: Number,
    default: 0,
  },
  // Beauty-specific review fields
  skinType: {
    type: String,
    enum: ['Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'],
  },
  skinTone: {
    type: String,
    enum: ['Fair', 'Light', 'Medium', 'Tan', 'Deep', 'Rich'],
  },
  ageRange: {
    type: String,
    enum: ['18-24', '25-34', '35-44', '45-54', '55+'],
  },
  // Review images
  images: [{
    url: String,
    caption: String,
  }],
  // Moderation
  isApproved: {
    type: Boolean,
    default: true,
  },
  moderationNote: String,
  // Response from seller/admin
  response: {
    comment: String,
    respondedBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
    },
    respondedAt: Date,
  },
}, {
  timestamps: true,
});

// Prevent user from submitting more than one review per product
reviewSchema.index({ product: 1, user: 1 }, { unique: true });

// Static method to get average rating and save to product
reviewSchema.statics.getAverageRating = async function(productId) {
  const obj = await this.aggregate([
    {
      $match: { product: productId, isApproved: true }
    },
    {
      $group: {
        _id: '$product',
        averageRating: { $avg: '$rating' },
        numReviews: { $sum: 1 }
      }
    }
  ]);

  try {
    if (obj.length > 0) {
      await this.model('Product').findByIdAndUpdate(productId, {
        averageRating: Math.round(obj[0].averageRating * 10) / 10,
        numReviews: obj[0].numReviews
      });
    } else {
      await this.model('Product').findByIdAndUpdate(productId, {
        averageRating: 0,
        numReviews: 0
      });
    }
  } catch (err) {
    console.error('Error updating product rating:', err);
  }
};

// Call getAverageRating after save
reviewSchema.post('save', async function() {
  await this.constructor.getAverageRating(this.product);
});

// Call getAverageRating after remove
reviewSchema.post('remove', async function() {
  await this.constructor.getAverageRating(this.product);
});

// Method to mark review as helpful
reviewSchema.methods.markAsHelpful = function() {
  this.helpfulVotes += 1;
  this.totalVotes += 1;
  return this.save();
};

// Method to mark review as not helpful
reviewSchema.methods.markAsNotHelpful = function() {
  this.totalVotes += 1;
  return this.save();
};

// Virtual for helpfulness percentage
reviewSchema.virtual('helpfulnessPercentage').get(function() {
  if (this.totalVotes === 0) return 0;
  return Math.round((this.helpfulVotes / this.totalVotes) * 100);
});

// Indexes
reviewSchema.index({ product: 1, createdAt: -1 });
reviewSchema.index({ user: 1 });
reviewSchema.index({ rating: -1 });
reviewSchema.index({ isApproved: 1 });

module.exports = mongoose.model('Review', reviewSchema);
