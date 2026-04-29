import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    date: { type: Date, required: true },
    description: { type: String, default: "", trim: true },
    created_at: { type: Date, default: Date.now },
  },
  { versionKey: false },
);

eventSchema.index({ user_id: 1, date: 1 });

export const Event = mongoose.model("Event", eventSchema);
