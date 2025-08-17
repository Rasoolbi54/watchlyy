import { connectDB } from "@/lib/db";
import { UsersOfVS } from "@/model/userSchema";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = 'asdfghjklzxcvbnm'; // use env in production

export const POST = async (req) => {
  try {
    const { name, email, password } = await req.json();

    await connectDB();

    const existingUser = await UsersOfVS.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ msg: "User already exists" }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await UsersOfVS.create({ name, email, password: hashedPassword });

    const token = jwt.sign({ userId: newUser._id }, JWT_SECRET, {
      expiresIn: "48h",
    });


    const response = NextResponse.json({ msg: "Registration successful" });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: false, // false for localhost (if needed)
      path: "/",
      maxAge: 60 * 60 * 24 * 2,
      sameSite: "strict",
    });

    return response;

  } catch (err) {
    return NextResponse.json({ msg: "Error", error: err.message }, { status: 500 });
  }
};
