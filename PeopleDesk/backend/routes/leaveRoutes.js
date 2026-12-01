const express = require("express");
const router = express.Router();

const {
  applyLeave,
  getLeaves,
  updateLeaveStatus,
} = require("../controllers/leaveController");

const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.post("/", applyLeave);
router.get("/", getLeaves);
router.patch("/:id/status", updateLeaveStatus);

module.exports = router;