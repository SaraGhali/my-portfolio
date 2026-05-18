import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret-key-for-development";

export async function GET(request) {
  try {
    await dbConnect();

    // Get cookie token
    const tokenObj = request.cookies.get("token");
    const token = tokenObj?.value;

    if (!token) {
      return NextResponse.json({ authenticated: false, user: null });
    }

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (err) {
      // Invalid or expired token, clear cookie
      const response = NextResponse.json({ authenticated: false, user: null });
      response.cookies.delete("token");
      return response;
    }

    // Retrieve user from DB
    const user = await User.findById(decoded.userId);
    if (!user) {
      const response = NextResponse.json({ authenticated: false, user: null });
      response.cookies.delete("token");
      return response;
    }

    return NextResponse.json({
      authenticated: true,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Session Error: ", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
