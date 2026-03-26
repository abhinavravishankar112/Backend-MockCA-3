## Problem Statement

Your task is to build a Mongoose model and three controller functions to manage "reviews" on a product platform. This assessment will test your ability to define a schema with multiple validation rules and implement the `Create`, `Read All`, and `Read by ID` CRUD operations.

### Part 1: The Model (`models/review.model.js`)

1. Define a `mongoose.Schema` for reviews.
2. **Schema Requirements:**
   - `username`: Must be a `String`, `required`, `trim`med, and have a `minLength` of `3`.
   - `rating`: Must be a `Number`, `required`, with a `min` value of `1` and a `max` value of `5`.
   - `reviewText`: Must be a `String`, `required`, with a `minLength` of `10` and a `maxLength` of `500`.
   - `productId`: Must be a `String`, `required`, and `trim`med.
3. The schema must have `timestamps` enabled.
4. Create and export a Mongoose model named **`Review`**.

### Part 2: The Controller (`controllers/review.controller.js`)

1. **`createReview` function:**
   - Must be `async` and use a `try...catch` block.
   - Use `Review.create(req.body)` to save a new review.
   - On success, respond with a **status code of `201`** and the newly created review object.
   - On failure, pass the error to `next()`.

2. **`getAllReviews` function:**
   - Must be `async` and use a `try...catch` block.
   - Use `Review.find({})` to retrieve all reviews.
   - On success, respond with a **status code of `200`** and an array of all reviews.
   - On failure, pass the error to `next()`.

3. **`getReviewById` function:**
   - Must be `async` and use a `try...catch` block.
   - Use `Review.findById(req.params.id)` to retrieve a single review by ID.
   - On success, respond with a **status code of `200`** and the review object.
   - If the review is not found (result is `null`), respond with a **status code of `404`** and `{ message: 'Review not found' }`.
   - On failure, pass the error to `next()`.

## How to Test Your Solution

1. Open the terminal.
2. Run `npm test`.
3. The test suite uses **mocking** to check your schema and controller logic without needing a real database. It will verify that you have defined the schema correctly and that your controllers call the right Mongoose methods.
4. Initially, all tests will fail. Your goal is to write the code to make them pass.
5. Your solution is complete when the output shows **`10 specs, 0 failures`**.

Good luck!