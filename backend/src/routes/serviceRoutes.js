const express = require("express");

const router = express.Router();

const Service = require("../models/Service");

router.get("/", async (req, res) => {
  try {
    const services =
      await Service.find().populate(
        "vendor"
      );

    res.status(200).json({
      success: true,
      services,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;