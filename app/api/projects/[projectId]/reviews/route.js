import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Review from "@/models/Review";
import User from "@/models/User";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret-key-for-development";

// 1. GET: Fetch all reviews for a project
export async function GET(request, { params }) {
  try {
    await dbConnect();
    const { projectId } = await params;
    const numericId = Number(projectId);

    if (isNaN(numericId)) {
      return NextResponse.json({ error: "Invalid Project ID" }, { status: 400 });
    }

    const reviews = await Review.find({ projectId: numericId }).sort({ createdAt: -1 });
    return NextResponse.json(reviews);
  } catch (err) {
    console.error("Fetch Reviews Error: ", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// 2. POST: Add a new review (Secured with JWT)
export async function POST(request, { params }) {
  try {
    await dbConnect();
    const { projectId } = await params;
    const numericId = Number(projectId);

    if (isNaN(numericId)) {
      return NextResponse.json({ error: "Invalid Project ID" }, { status: 400 });
    }

    // Authenticate user via JWT Cookie
    const tokenObj = request.cookies.get("token");
    const token = tokenObj?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Authentication required. Please login to post a review." },
        { status: 401 }
      );
    }

    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (err) {
      return NextResponse.json(
        { error: "Session expired or invalid. Please login again." },
        { status: 401 }
      );
    }

    // Get user details to associate with review
    const user = await User.findById(decoded.userId);
    if (!user) {
      return NextResponse.json(
        { error: "User profile not found." },
        { status: 401 }
      );
    }

    // Parse review details from request body
    const { body, rating } = await request.json();

    if (!body || !body.trim()) {
      return NextResponse.json({ error: "Review text is required" }, { status: 400 });
    }

    const numericRating = Number(rating);
    if (isNaN(numericRating) || numericRating < 1 || numericRating > 5) {
      return NextResponse.json(
        { error: "Rating must be an integer between 1 and 5" },
        { status: 400 }
      );
    }

    // Create review, utilizing authenticated user's name & email
    const review = await Review.create({
      projectId: numericId,
      name: user.name,
      email: user.email,
      body: body.trim(),
      rating: numericRating,
      userId: user._id,
    });

    return NextResponse.json(review, { status: 201 });
  } catch (err) {
    console.error("Create Review Error: ", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
