const express = require('express');
const reviewController = require('./controllers/review.controller');

const app = express();
app.use(express.json());

if (reviewController && reviewController.createReview) {
  app.post('/reviews', reviewController.createReview);
}
if (reviewController && reviewController.getAllReviews) {
  app.get('/reviews', reviewController.getAllReviews);
}
if (reviewController && reviewController.getReviewById) {
  app.get('/reviews/:id', reviewController.getReviewById);
}

app.use((err, req, res, next) => {
  res.status(400).json({ status: 'fail', message: err.message });
});

module.exports = app;