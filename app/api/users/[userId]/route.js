import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";

export async function GET(request, { params }) {
  try {
    await dbConnect();
    const { userId } = await params;

    // Find the developer admin profile
    let userObj = await User.findOne({ role: "admin" });

    // Graceful fallback if not seeded
    if (!userObj) {
      userObj = {
        name: "Leanne Graham",
        email: "Sincere@april.biz",
        website: "hildegard.org",
        city: "Gwenborough",
        companyName: "Romaguera-Crona",
      };
    }

    return NextResponse.json({
      id: 1,
      name: userObj.name,
      email: userObj.email,
      website: userObj.website,
      address: {
        city: userObj.city || userObj.address?.city || "",
      },
      company: {
        name: userObj.companyName || userObj.company?.name || "",
      },
    });
  } catch (err) {
    console.error("User API Error: ", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
