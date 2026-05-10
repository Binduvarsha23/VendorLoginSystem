const Booking = require("../models/Booking");

const Service = require("../models/Service");


// GET VENDOR REQUESTS
exports.getVendorRequests =
  async (req, res) => {
    try {
      const requests =
        await Booking.find({
          vendor: req.user.id,
          status: "pending",
        })
          .populate("customer")
          .populate("service");

      res.status(200).json({
        success: true,
        requests,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };


// ACCEPT BOOKING
exports.acceptBooking =
  async (req, res) => {
    try {
      const booking =
        await Booking.findById(
          req.params.id
        );

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Booking not found",
        });
      }

      booking.status = "accepted";

      await booking.save();

      res.status(200).json({
        success: true,
        message: "Booking accepted",
        booking,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };


// MARK DELIVERED
exports.markDelivered =
  async (req, res) => {
    try {
      const booking =
        await Booking.findById(
          req.params.id
        );

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Booking not found",
        });
      }

      booking.status = "completed";

      await booking.save();

      res.status(200).json({
        success: true,
        message:
          "Service marked completed",
        booking,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };


// VENDOR SERVICE HISTORY
exports.serviceHistory =
  async (req, res) => {
    try {
      const history =
        await Booking.find({
          vendor: req.user.id,
        })
          .populate("customer")
          .populate("service");

      res.status(200).json({
        success: true,
        history,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };