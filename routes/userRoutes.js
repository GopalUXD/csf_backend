const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const verifyToken = require("../middleware/authMiddleware");

// Get all users
router.get("/all", verifyToken, userController.getUsers);

// Get user by ID
router.get("/get/:id", verifyToken, userController.getUser);

// Create new user
router.post("/create", verifyToken, userController.createUser);

// Update user
router.put("/update/:id", verifyToken, userController.updateUser);

// Delete user
router.delete("/delete/:id", verifyToken, userController.deleteUser);

module.exports = router;
