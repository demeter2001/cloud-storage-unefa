import { User } from "../models/User.js";

export async function register(req, res) {
  try {
    const { firstName, lastName, username, email, password } = req.body;
    const name = `${firstName || ""} ${lastName || ""}`.trim();
    if (!name || !username || !email || !password) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) return res.status(409).json({ message: "User already exists" });
    const user = await User.create({
      name,
      username,
      email,
      password_hash: password,
    });
    return res.status(201).json({ user: { _id: user._id, name: user.name, username: user.username, email: user.email } });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function login(req, res) {
  try {
    const { identifier, password } = req.body;
    const user = await User.findOne({ $or: [{ email: identifier }, { username: identifier }] });
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.password_hash !== password) return res.status(401).json({ message: "Unauthorized" });
    return res.json({ user: { _id: user._id, name: user.name, username: user.username, email: user.email } });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function me(req, res) {
  return res.json({ user: null });
}
