import { File } from "../models/File.js";
import { User } from "../models/User.js";

async function resolveOwnerId() {
  const firstUser = await User.findOne();
  return firstUser?._id;
}

export async function listFiles(_req, res) {
  try {
    const ownerId = await resolveOwnerId();
    if (!ownerId) return res.json({ items: [] });
    const items = await File.find({ owner_id: ownerId }).sort({ uploaded_at: -1 });
    return res.json({ items });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function createFile(req, res) {
  try {
    const ownerId = await resolveOwnerId();
    if (!ownerId) return res.status(400).json({ message: "No user available for ownership" });
    const { filename, size, mimetype } = req.body;
    const file = await File.create({
      owner_id: ownerId,
      filename,
      size,
      mimetype,
      s3_url_or_path: "",
    });
    return res.status(201).json({ item: file });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}
