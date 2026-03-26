const mongoose = require('mongoose');
const reviewSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    reviewText: {
      type: String,
      required: true,
      minlength: 10,
      maxLength: 500,
    },
    productId: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);
module.exports = mongoose.model('Review', reviewSchema);

/**
 * TODO: Define the Review Schema.
 *
 * - It should have a 'username' field: String, required, trimmed, minLength of 3.
 * - It should have a 'rating' field: Number, required, min of 1, max of 5.
 * - It should have a 'reviewText' field: String, required, minLength of 10, maxLength of 500.
 * - It should have a 'productId' field: String, required, trimmed.
 * - It must have timestamps enabled.
 *
 * TODO: Create and export the Review model.
 */

// Your implementation here.
// The tests will fail until you define the schema and export the model.
