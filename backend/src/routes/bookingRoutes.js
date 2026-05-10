const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const {
  createBooking,
  getCustomerBookings,
  getBookingById,
} = require(
  "../controllers/bookingController"
);


// CREATE BOOKING
router.post(
  "/create-booking",
  authMiddleware,
  createBooking
);


// GET CUSTOMER BOOKINGS
router.get(
  "/my-bookings",
  authMiddleware,
  getCustomerBookings
);


// GET SINGLE BOOKING
router.get(
  "/:id",
  authMiddleware,
  getBookingById
);

module.exports = router;