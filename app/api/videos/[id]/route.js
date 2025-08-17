import { connectDB } from "@/lib/db";
import { VideoStreamUser } from "@/model/schema";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

export const GET = async (req, context) => {
  try {
    await connectDB();

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ msg: "Invalid ID" }, { status: 400 });
    }

    const video = await VideoStreamUser.findById(id);
    if (!video) {
      return NextResponse.json({ msg: "Video not found" }, { status: 404 });
    }

    return NextResponse.json({ video });
  } catch (err) {
    return NextResponse.json({ msg: "Error", error: err.message }, { status: 500 });
  }
};


export const PATCH = async (req, context) => {
  try {
    await connectDB();

    const { action } = await req.json();
    const { id } = await context.params;

    if (!["like", "dislike"].includes(action)) {
      return new Response("Invalid action", { status: 400 });
    }

    const updateField = action === "like"
      ? { $inc: { likes: 1 } }
      : { $inc: { dislikes: 1 } };

    const updatedVideo = await VideoStreamUser.findByIdAndUpdate(
      id,
      updateField,
      { new: true }
    );

    if (!updatedVideo) return new Response("Video not found", { status: 404 });

    return Response.json(updatedVideo);
  } catch (err) {
    console.error("PATCH error:", err);
    return new Response("Server error", { status: 500 });
  }
};
