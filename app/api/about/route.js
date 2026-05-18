import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";

export async function GET() {
  try {
    await dbConnect();

    // Query for developer admin profile
    let developer = await User.findOne({ role: "admin" });

    // Graceful fallback if database is not seeded yet
    if (!developer) {
      console.warn("⚠️ Warning: No admin profile found in database. Returning fallback profile.");
      developer = {
        name: "Leanne Graham",
        email: "Sincere@april.biz",
        website: "hildegard.org",
        city: "Gwenborough",
        companyName: "Romaguera-Crona",
        bio: "I am a passionate web developer with experience in building modern web applications using Next.js, React, and Node.js. (Note: database not seeded yet).",
        skills: ["React", "Angular", "Next.js", "Node.js", "MongoDB", "TypeScript"],
        experiences: [
          { role: "Developer", company: "Portfolio", period: "Present" }
        ],
      };
    }

    // Structure matches the schema and JSONPlaceholder expectation
    return NextResponse.json({
      name: developer.name,
      email: developer.email,
      website: developer.website,
      address: {
        city: developer.city,
      },
      company: {
        name: developer.companyName,
      },
      skills: developer.skills,
      experiences: developer.experiences,
    });
  } catch (err) {
    console.error("About API Error: ", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
