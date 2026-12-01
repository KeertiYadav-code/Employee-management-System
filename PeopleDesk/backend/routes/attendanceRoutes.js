
const express = require("express");
const router = express.Router();

const {
  checkIn,
  checkOut,
  getAttendance,
} = require("../controllers/attendanceController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// All attendance routes require Admin login
router.use(protect, authorizeRoles("admin"));

router.post("/checkin", checkIn);
router.post("/checkout", checkOut);
router.get("/", getAttendance);

module.exports = router;
