const Booking = require("../models/Booking");

const Service = require("../models/Service");


// CREATE BOOKING
exports.createBooking = async (
  req,
  res
) => {
  try {
    const {
      serviceId,
      bookingDate,
      address,
      city,
      state,
      pincode,
      notes,
    } = req.body;

    const service =
      await Service.findById(serviceId);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    const booking =
      await Booking.create({
        customer: req.user.id,
        vendor: service.vendor,
        service: service._id,
        bookingDate,
        address,
        city,
        state,
        pincode,
        notes,
        totalAmount: service.price,
      });

    res.status(201).json({
      success: true,
      message: "Booking created",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET CUSTOMER BOOKINGS
exports.getCustomerBookings =
  async (req, res) => {
    try {
      const bookings =
        await Booking.find({
          customer: req.user.id,
        })
          .populate("service")
          .populate("vendor");

      res.status(200).json({
        success: true,
        bookings,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };


// GET SINGLE BOOKING
exports.getBookingById =
  async (req, res) => {
    try {
      const booking =
        await Booking.findById(
          req.params.id
        )
          .populate("service")
          .populate("vendor")
          .populate("customer");

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Booking not found",
        });
      }

      res.status(200).json({
        success: true,
        booking,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };