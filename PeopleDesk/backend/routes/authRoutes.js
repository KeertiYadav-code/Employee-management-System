
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
} = require("../controllers/authController");

const {
  registerValidation,
  loginValidation,
} = require("../validators/authValidator");

// Register
router.post("/register", registerValidation, registerUser);

// Login
router.post("/login", loginValidation, loginUser);

module.exports = router;