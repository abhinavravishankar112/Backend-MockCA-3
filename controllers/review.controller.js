// The test suite will fail if it cannot require the model,
// so we provide a placeholder to prevent a crash.
const Review = require('../models/review.model') || {};

/**
 * Implement the createReview controller.
 * - It should be an async function.
 * - It must use a try...catch block.
 * - It must use Review.create() with req.body.
 * - On success, respond with status 201 and the new review.
 * - On failure, pass the error to next().
 */
const createReview = async(req, res, next) => {
  try{
    const newReview = await Review.create(req.body);
    res.status(201).json(newReview);
  } catch(error){
    next(error);
  }
}

/**
 * Implement the getAllReviews controller.
 * - It should be an async function.
 * - It must use a try...catch block.
 * - It must use Review.find() to get all reviews.
 * - On success, respond with status 200 and all reviews.
 * - On failure, pass the error to next().
 */
const getAllReviews = async(req, res, next) => {
  try{
    const reviews = await Review.find({});
    res.status(200).json(reviews);
  } catch(error){
    next(error);
  }
}

/**
 * Implement the getReviewById controller.
 * - It should be an async function.
 * - It must use a try...catch block.
 * - It must use Review.findById() with req.params.id.
 * - On success, respond with status 200 and the review.
 * - If not found, respond with status 404 and { message: 'Review not found' }.
 * - On failure, pass the error to next().
 */
const getReviewById = async(req, res, next) => {
  try{
    const review = await Review.findById(req.params.id);
    if(!review){
      res.status(404).json({message: 'Review not found'})
    }
    res.status(200).json(review);
  } catch(error){
    throw(error)
  }
}

module.exports = {
  createReview,
  getAllReviews,
  getReviewById,
};
