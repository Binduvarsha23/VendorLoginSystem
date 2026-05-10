const User = require("../models/User");

const jwt = require("jsonwebtoken");

const bcrypt = require("bcryptjs");
const sendEmail = require("../utils/sendEmail");
const generateOtp = require("../utils/generateOtp");

exports.customerAuth = async (req, res) => {
  try {
    const { fullName, phone, email, firebaseUID } = req.body;

    let user = await User.findOne({ email });

    const otp = generateOtp();
    const otpExpires = Date.now() + 10 * 60 * 1000; // 10 min

    if (!user) {
      user = await User.create({
        fullName,
        phone,
        email,
        firebaseUID,
        role: "customer",
        otp,
        otpExpires,
      });
    } else {
      user.otp = otp;
      user.otpExpires = otpExpires;
      await user.save();
    }

    await sendEmail(
      email,
      "Your OTP Verification Code",
      `<h2>Your OTP is: ${otp}</h2><p>Valid for 10 minutes</p>`
    );

    res.status(200).json({
      success: true,
      message: "OTP sent to email",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.verifyCustomerOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

if (String(user.otp) !== String(otp)){
  return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    if (user.otpExpires < Date.now()) {
      return res.status(400).json({
        success: false,
        message: "OTP expired",
      });
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      success: true,
      message: "Account verified successfully",
      token,
      user,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// VENDOR REGISTER
exports.vendorRegister = async (req, res) => {
  try {
    const {
      fullName,
      email,
      password,
      phone,
    } = req.body;

    const existingVendor =
      await User.findOne({ email });

    if (existingVendor) {
      return res.status(400).json({
        success: false,
        message: "Vendor already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const vendor = await User.create({
      fullName,
      email,
      password: hashedPassword,
      phone,
      role: "vendor",
    });

    res.status(201).json({
      success: true,
      message: "Vendor registered",
      vendor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// VENDOR LOGIN
exports.vendorLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const vendor = await User.findOne({ email, role: "vendor" });

    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: "Vendor not found",
      });
    }

    const isMatch = await bcrypt.compare(password, vendor.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = jwt.sign(
      { id: vendor._id, role: vendor.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

   res.status(200).json({
  success: true,
  message: "Vendor login successful",
  token,
  user: {
    _id: vendor._id,
    fullName: vendor.fullName,
    email: vendor.email,
    phone: vendor.phone,
    role: vendor.role,
  },
});
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
