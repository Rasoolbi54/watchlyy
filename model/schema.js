import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  category: { type: String, default: "others" },
  videoUrl: { type: String, required: true },
  streamUrl: { type: String },
  thumbnailUrl: { type: String },
  uploadedAt: { type: Date, default: Date.now },
  likes: { type: Number, default: 0 },
  dislikes: { type: Number, default: 0 },
}, { versionKey: false } );

export const VideoStreamUser =
  mongoose.models.VideoStreamUser || mongoose.model("VideoStreamUser", videoSchema);
