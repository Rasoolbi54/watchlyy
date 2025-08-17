import { connectDB } from "@/lib/db";
import { UsersOfVS } from "@/model/userSchema";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const JWT_SECRET = "asdfghjklzxcvbnm"; // use process.env.JWT_SECRET in production

export const GET = async (req) => {
  try {
    await connectDB();

    const cookieStore = await cookies(); // ✅ FIXED
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json(null, { status: 200 });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await UsersOfVS.findById(decoded.userId).select("name email theme");

    if (!user) {
      return NextResponse.json(null, { status: 200 });
    }

    return NextResponse.json({
      name: user.name,
      email: user.email,
    });
  } catch (err) {
    return NextResponse.json(null, { status: 200 });
  }
};
