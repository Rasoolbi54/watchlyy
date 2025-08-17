import { connectDB } from "@/lib/db";
import { UsersOfVS } from "@/model/userSchema";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = 'asdfghjklzxcvbnm';

export const POST = async (req) => {
  try {
    const { email, password } = await req.json();
    await connectDB();

    const user = await UsersOfVS.findOne({ email });
    if (!user) {
      return NextResponse.json({ msg: "Email id does not exists" }, { status: 404 });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ msg: "You have entered wrong password" }, { status: 401 });
    }

    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: "48h" });

    const response = NextResponse.json({ msg: "Login successful" });
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: false, // set false for localhost if not using HTTPS
      path: "/",
     maxAge: 60 * 60 * 24 * 2, 
      sameSite: "strict",
    });

    return response;
  } catch (err) {
    return NextResponse.json({ msg: "Error", error: err.message }, { status: 500 });
  }
};


