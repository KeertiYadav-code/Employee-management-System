
const express = require("express");
const router = express.Router();

const {
  addEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/employeeController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Employee routes
router
  .route("/")
  .post(protect, authorizeRoles("admin"), addEmployee)
  .get(protect, authorizeRoles("admin"), getEmployees);

// Single employee routes
router
  .route("/:id")
  .get(protect, authorizeRoles("admin"), getEmployeeById)
  .put(protect, authorizeRoles("admin"), updateEmployee)
  .delete(protect, authorizeRoles("admin"), deleteEmployee);

module.exports = router;
