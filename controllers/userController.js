const User = require("../models/userModel");
const bcrypt = require("bcrypt");

// Get all users
exports.getUsers = (req, res) => {
  User.getAll((err, data) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Error retrieving users",
        error: err,
      });
    }

    if (!data || data.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No users found",
        count: 0,
        users: [],
      });
    }

    res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      count: data.length,
      users: data,
    });
  });
};

// Get single user
exports.getUser = (req, res) => {
  User.getById(req.params.id, (err, data) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Error retrieving user",
        error: err,
      });
    }

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User retrieved successfully",
      user: data,
    });
  });
};

// Create new user
exports.createUser = (req, res) => {
  const { email, password, company, role } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }

  // Check if email exists
  User.getByEmail(email, async (err, existingUser) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Error checking existing user",
        error: err,
      });
    }

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already in use",
      });
    }

    try {
      // Hash password before saving
      const hashedPassword = await bcrypt.hash(password, 10); // 10 = salt rounds

      const newUser = { email, password: hashedPassword, company, role };

      User.create(newUser, (err, data) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: "Error creating user",
            error: err,
          });
        }

        // exclude password from response
        const { password, ...safeData } = data;

        res.status(201).json({
          success: true,
          message: "User created successfully",
          user: safeData,
        });
      });
    } catch (hashErr) {
      return res.status(500).json({
        success: false,
        message: "Error hashing password",
        error: hashErr,
      });
    }
  });
};

// Update user
exports.updateUser = (req, res) => {
  const updateData = {
    email: req.body.email,
    company: req.body.company,
    role: req.body.role,
  };

  User.update(req.params.id, updateData, (err, data) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Error updating user",
        error: err,
      });
    }

    if (data.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
    });
  });
};

// Delete user
exports.deleteUser = (req, res) => {
  User.delete(req.params.id, (err, data) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Error deleting user",
        error: err,
      });
    }

    if (data.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  });
};
