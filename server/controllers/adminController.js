import { clerkClient } from "@clerk/express";
import User from "../models/User.js";

// ─── GET ALL USERS ───────────────────────────────────────
export const getUsers = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied." });
    }
    const users = await User.find().select("-clerkId -password").sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};





// ─── BAN / UNBAN USER ────────────────────────────────────
export const toggleBanUser = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied." });
    }

    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: "Cannot ban your own account." });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const isBanned = !user.isBanned;
    await User.findByIdAndUpdate(user._id, { $set: { isBanned } }, { runValidators: false });

    res.status(200).json({
      message: isBanned ? "User banned successfully." : "User unbanned successfully.",
      isBanned,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─── CHANGE USER ROLE ────────────────────────────────────
export const changeUserRole = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied." });
    }

    const { role } = req.body;

    if (!role || !["user", "admin"].includes(role)) {
      return res.status(400).json({ message: "Role must be user or admin." });
    }

    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: "Cannot change your own role." });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: false }
    ).select("-clerkId -password");

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    res.status(200).json({ message: "Role updated successfully.", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

