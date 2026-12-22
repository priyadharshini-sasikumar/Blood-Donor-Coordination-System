import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

const clean = (value) => typeof value === "string" ? value.trim() : "";

router.post("/register", async (req, res) => {
  try {
    const role = clean(req.body.role).toLowerCase();
    const username = clean(req.body.username);
    const mobile = clean(req.body.mobile);
    const password = typeof req.body.password === "string" ? req.body.password : "";

    if (!["donor", "hospital"].includes(role))
      return res.status(400).json({ message: "Choose donor or hospital registration." });
    if (username.length < 3 || username.length > 80)
      return res.status(400).json({ message: "Username / hospital name must be 3–80 characters." });
    if (password.length < 8)
      return res.status(400).json({ message: "Password must contain at least 8 characters." });
    if (role === "donor" && !/^[0-9]{10}$/.test(mobile))
      return res.status(400).json({ message: "Enter a valid 10-digit donor mobile number." });

    const normalizedUsername = username.toLowerCase();
    const existing = await User.findOne({ username: normalizedUsername });
    if (existing) return res.status(409).json({ message: "This username is already registered." });

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({
      role,
      username: normalizedUsername,
      mobile: role === "donor" ? mobile : (mobile || null),
      passwordHash
    });
    return res.status(201).json({
      message: "Registration successful. Please log in.",
      user: { id: user._id, role: user.role, username: user.username }
    });
  } catch (error) {
    if (error?.code === 11000) return res.status(409).json({ message: "Username or mobile number is already registered." });
    console.error(error);
    return res.status(500).json({ message: "Unable to register right now." });
  }
});

router.post("/login", async (req, res) => {
  try {
    const username = clean(req.body.username).toLowerCase();
    const password = typeof req.body.password === "string" ? req.body.password : "";
    const user = await User.findOne({ username }).select("+passwordHash");
    if (!user || !(await bcrypt.compare(password, user.passwordHash)))
      return res.status(401).json({ message: "Invalid username or password." });

    const token = jwt.sign(
      { sub: user._id.toString(), role: user.role, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );
    return res.json({
      message: "Login successful.",
      token,
      user: { id: user._id, role: user.role, username: user.username, mobile: user.mobile }
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Unable to log in right now." });
  }
});

router.get("/me", requireAuth, async (req, res) => {
  const user = await User.findById(req.user.sub).select("role username mobile createdAt");
  if (!user) return res.status(404).json({ message: "Account not found." });
  res.json({ user });
});

export default router;
