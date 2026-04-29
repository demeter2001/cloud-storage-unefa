import { Event } from "../models/Event.js";
import { User } from "../models/User.js";

async function resolveUserId() {
  const firstUser = await User.findOne();
  return firstUser?._id;
}

export async function listEvents(_req, res) {
  try {
    const userId = await resolveUserId();
    if (!userId) return res.json({ items: [] });
    const items = await Event.find({ user_id: userId }).sort({ date: 1 });
    return res.json({ items });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function createEvent(req, res) {
  try {
    const userId = await resolveUserId();
    if (!userId) return res.status(400).json({ message: "No user available for ownership" });
    const { title, date, description } = req.body;
    const item = await Event.create({ user_id: userId, title, date, description });
    return res.status(201).json({ item });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function updateEvent(req, res) {
  try {
    const { id } = req.params;
    const item = await Event.findByIdAndUpdate(id, req.body, { new: true });
    if (!item) return res.status(404).json({ message: "Event not found" });
    return res.json({ item });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function deleteEvent(req, res) {
  try {
    const { id } = req.params;
    const item = await Event.findByIdAndDelete(id);
    if (!item) return res.status(404).json({ message: "Event not found" });
    return res.json({ deleted: true });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}
