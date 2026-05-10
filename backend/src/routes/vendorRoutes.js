const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const roleMiddleware = require(
  "../middleware/roleMiddleware"
);

const {
  getVendorRequests,
  acceptBooking,
  markDelivered,
  serviceHistory,
} = require(
  "../controllers/vendorController"
);


// GET ALL REQUESTS
router.get(
  "/requests",
  authMiddleware,
  roleMiddleware("vendor"),
  getVendorRequests
);


// ACCEPT BOOKING
router.put(
  "/accept/:id",
  authMiddleware,
  roleMiddleware("vendor"),
  acceptBooking
);


// MARK DELIVERED
router.put(
  "/deliver/:id",
  authMiddleware,
  roleMiddleware("vendor"),
  markDelivered
);


// SERVICE HISTORY
router.get(
  "/history",
  authMiddleware,
  roleMiddleware("vendor"),
  serviceHistory
);

module.exports = router;