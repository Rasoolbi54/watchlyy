import { connectDB } from "@/lib/db";
import { VideoStreamUser } from "@/model/schema";
import { NextResponse } from "next/server";

export const POST = async (req) => {
  try {
    await connectDB()
    const body = await req.json()
    const { title, description, streamUrl, category, videoUrl, thumbnailUrl } = body;
    if (!streamUrl || streamUrl === '') {
      console.error("No stream URL generated");
      return NextResponse.json({ msg: "Error there is no streamurl" }, { status: 500 });
    }
    const newVideo = await VideoStreamUser.create({
      title,
      description,
      streamUrl,
      category,
      videoUrl,
      thumbnailUrl
    });


    return NextResponse.json({ message: 'Uploaded successfully', video: newVideo });

  } catch (err) {
    return NextResponse.json({ msg: "Error", error: err.message }, { status: 500 });
  }
}

export const GET = async (req) => {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "6");
    const skip = (page - 1) * limit;
    const category = searchParams.get("category");

    // Filter by category only if provided and not 'all'
    const filter = category && category !== "all" ? { category } : {};

    const videos = await VideoStreamUser.find(filter)
    .sort({ 
    likes: -1,          // 50% weight
    createdAt: -1       // 50% weight for recent videos
  })
      .skip(skip)
      .limit(limit);

    return NextResponse.json({ videos });
  } catch (err) {
    return NextResponse.json({ msg: "Error", error: err.message }, { status: 500 });
  }
};

