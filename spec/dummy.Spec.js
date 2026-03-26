const express = require('express');
const request = require('supertest');
const mongoose = require('mongoose');

let Review;
try {
  Review = require('../models/review.model');
} catch (e) {
  Review = null;
}

let reviewController;
try {
  reviewController = require('../controllers/review.controller');
} catch (e) {
  reviewController = null;
}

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

describe('Mock Assessment: Reviews API', () => {
  afterAll(async () => {
    await mongoose.connection.close();
  });

  describe('Review Model and Schema', () => {
    it('TC1: should define and export the Review model correctly with all four required fields', () => {
      expect(Review).toBeDefined(
        'The Review model is not exported from review.model.js'
      );
      expect(Review.modelName).toBe('Review');
      const schema = Review.schema;
      expect(schema.path('username')).toBeDefined();
      expect(schema.path('rating')).toBeDefined();
      expect(schema.path('reviewText')).toBeDefined();
      expect(schema.path('productId')).toBeDefined();
    });

    it('TC2: should have correct validation on username (String, required, trim, minLength 3) and productId (String, required, trim)', () => {
      expect(Review).toBeDefined();
      const schema = Review.schema;
      expect(schema.path('username').instance).toBe('String');
      expect(schema.path('username').isRequired).toBe(true);
      expect(schema.path('username').options.trim).toBe(true);
      expect(schema.path('username').options.minLength || schema.path('username').options.minlength).toBe(3);
      expect(schema.path('productId').instance).toBe('String');
      expect(schema.path('productId').isRequired).toBe(true);
      expect(schema.path('productId').options.trim).toBe(true);
    });

    it('TC3: should have correct validation on rating (Number, required, min 1, max 5) and reviewText (String, required, minLength 10, maxLength 500)', () => {
      expect(Review).toBeDefined();
      const schema = Review.schema;
      expect(schema.path('rating').instance).toBe('Number');
      expect(schema.path('rating').isRequired).toBe(true);
      expect(schema.path('rating').options.min).toBe(1);
      expect(schema.path('rating').options.max).toBe(5);
      expect(schema.path('reviewText').instance).toBe('String');
      expect(schema.path('reviewText').isRequired).toBe(true);
      expect(schema.path('reviewText').options.minLength || schema.path('reviewText').options.minlength).toBe(10);
      expect(schema.path('reviewText').options.maxLength || schema.path('reviewText').options.maxlength).toBe(500);
    });

    it('TC4: should have timestamps enabled on the schema', () => {
      expect(Review).toBeDefined();
      const schema = Review.schema;
      expect(schema.options.timestamps).toBe(true);
    });
  });

  describe('Review Controllers', () => {
    let createSpy, findSpy, findByIdSpy;

    beforeEach(() => {
      if (Review) {
        createSpy = spyOn(Review, 'create').and.callFake(async (data) =>
          Promise.resolve({ _id: new mongoose.Types.ObjectId(), ...data })
        );
        findSpy = spyOn(Review, 'find').and.returnValue(
          Promise.resolve([
            { username: 'User1', rating: 5, reviewText: 'Excellent product!', productId: 'PROD123' }
          ])
        );
        findByIdSpy = spyOn(Review, 'findById').and.callFake(async (id) => {
          if (id === 'validId123') {
            return Promise.resolve({
              _id: 'validId123',
              username: 'User1',
              rating: 5,
              reviewText: 'Excellent product!',
              productId: 'PROD123'
            });
          }
          return Promise.resolve(null);
        });
      }
    });

    it('TC5: POST /reviews should call Review.create with request body and return status 201 with the new review', async () => {
      const newReview = {
        username: 'Kalvian',
        rating: 4,
        reviewText: 'This is a great product with good quality!',
        productId: 'PROD456',
      };
      const response = await request(app).post('/reviews').send(newReview);
      expect(createSpy).toHaveBeenCalledWith(newReview);
      expect(response.statusCode).toBe(201);
      expect(response.body.username).toBe('Kalvian');
      expect(response.body.rating).toBe(4);
    });

    it('TC6: POST /reviews should trigger the error handler if creation fails', async () => {
      const errorMessage = 'Database error';
      // Reset the spy for this specific test
      createSpy.and.callFake(async () => {
        throw new Error(errorMessage);
      });
      
      const badReview = {
        username: 'Test',
        rating: 3,
        reviewText: 'This will fail for some reason',
        productId: 'PROD789',
      };

      const response = await request(app)
        .post('/reviews')
        .send(badReview);
      
      expect(response.statusCode).toBe(400);
      expect(response.body.message).toBe(errorMessage);
    });

    it('TC7: GET /reviews should call Review.find and return all reviews with status 200', async () => {
      const response = await request(app).get('/reviews');
      expect(findSpy).toHaveBeenCalledWith({});
      expect(response.statusCode).toBe(200);
      expect(response.body.length).toBe(1);
      expect(response.body[0].username).toBe('User1');
    });

    it('TC8: GET /reviews/:id should call Review.findById with correct ID and return status 200 with the review when found', async () => {
      const response = await request(app).get('/reviews/validId123');
      expect(findByIdSpy).toHaveBeenCalledWith('validId123');
      expect(response.statusCode).toBe(200);
      expect(response.body.username).toBe('User1');
      expect(response.body._id).toBe('validId123');
    });

    it('TC9: GET /reviews/:id should return status 404 with message "Review not found" when review does not exist', async () => {
      const response = await request(app).get('/reviews/invalidId456');
      expect(response.statusCode).toBe(404);
      expect(response.body.message).toBe('Review not found');
    });

    it('TC10: All three controllers should use try...catch for error handling', () => {
      expect(reviewController).toBeDefined(
        'The reviewController is not exported correctly.'
      );
      expect(reviewController.createReview.toString()).toContain('try');
      expect(reviewController.createReview.toString()).toContain('catch');
      expect(reviewController.getAllReviews.toString()).toContain('try');
      expect(reviewController.getAllReviews.toString()).toContain('catch');
      expect(reviewController.getReviewById.toString()).toContain('try');
      expect(reviewController.getReviewById.toString()).toContain('catch');
    });
  });
});