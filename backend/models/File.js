import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    owner_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    filename: { type: String, required: true, trim: true },
    size: { type: Number, required: true },
    mimetype: { type: String, required: true, trim: true },
    s3_url_or_path: { type: String, default: "" },
    uploaded_at: { type: Date, default: Date.now },
  },
  { versionKey: false },
);

fileSchema.index({ owner_id: 1 });

export const File = mongoose.model("File", fileSchema);
