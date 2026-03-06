const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/authMiddleware");
const bcrypt = require("bcryptjs");
const User = require("../models/User");


// GET /api/users/me - Get current user profile
router.get("/me", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch user profile" });
  }
});

// // PUT /api/users/me - Update name/email/password
// router.put("/me", verifyToken, async (req, res) => {
//   try {
//     const updated = await User.findByIdAndUpdate(
//       req.user.id,
//       { $set: req.body },
//       { new: true }
//     ).select("-password");
//     res.json(updated);
//   } catch (err) {
//     res.status(500).json({ message: "Failed to update profile" });
//   }
// });



router.put("/me", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update name & email
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    // Handle password separately
    if (req.body.password && req.body.password.trim() !== "") {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(req.body.password, salt);
    }

    await user.save();

    res.json({
      name: user.name,
      email: user.email,
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to update profile" });
  }
});

module.exports = router;
