const express = require("express");
const router = express.Router();

const {
  checkIn,
  checkOut,
  getAttendance,
} = require("../controllers/attendanceController");

const { protect } = require("../middleware/authMiddleware");

// All attendance routes require authentication
router.use(protect);

// Employee: own check-in/check-out
router.post("/checkin", checkIn);
router.post("/checkout", checkOut);

// Employee: own records | Admin: all records
router.get("/", getAttendance);

module.exports = router;