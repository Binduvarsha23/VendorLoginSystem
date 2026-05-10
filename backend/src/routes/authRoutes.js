const express = require("express");
const router = express.Router();

const {
  customerAuth,
  verifyCustomerOtp,
  vendorRegister,
  vendorLogin,
} = require("../controllers/authController");


// CUSTOMER AUTH (SEND OTP)
router.post("/customer-auth", customerAuth);

// CUSTOMER OTP VERIFY
router.post("/verify-otp", verifyCustomerOtp);


// VENDOR REGISTER
router.post("/vendor-register", vendorRegister);


// VENDOR LOGIN
router.post("/vendor-login", vendorLogin);

module.exports = router;