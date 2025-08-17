import { NextResponse } from "next/server";

export const GET = async () => {
  // Clear the token cookie by setting it with an expired date
  const response = NextResponse.json({ message: "Signed out successfully" });

  response.cookies.set("token", "", {
    httpOnly: true,
    secure: true,
    path: "/",
    expires: new Date(0),
  });

  return response;
};
