const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Auth = require("../models/authModel");

const JWT_SECRET = process.env.JWT_SECRET;

// Login user
exports.login = (req, res) => {
  const { email, password } = req.body;

  console.log("Login attempt:", email);

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }

  Auth.getByEmail(email, async (err, user) => {
    if (err)
      return res
        .status(500)
        .json({ success: false, message: "DB error", error: err });

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    try {
      // Compare password
      const isMatch = await bcrypt.compare(password, user.password);

      console.log("Password match:", isMatch);

      if (!isMatch) {
        return res
          .status(401)
          .json({ success: false, message: "Invalid email or password" });
      }

      // Generate JWT
      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: "1h" }
      );

      console.log("Generated token:", token);

      // Exclude password from response
      const { password: pwd, ...safeUser } = user;

      res.status(200).json({
        success: true,
        message: "Login successful",
        token,
        user: safeUser,
      });
    } catch (compareErr) {
      res.status(500).json({
        success: false,
        message: "Error checking password",
        error: compareErr,
      });
    }
  });
};
