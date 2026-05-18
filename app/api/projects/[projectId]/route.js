import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Project from "@/models/Project";

export async function GET(request, { params }) {
  try {
    await dbConnect();
    const { projectId } = await params;
    const numericId = Number(projectId);

    if (isNaN(numericId)) {
      return NextResponse.json({ error: "Invalid Project ID" }, { status: 400 });
    }

    let project = await Project.findOne({ id: numericId });

    // Fallback if not seeded
    if (!project) {
      console.warn(`⚠️ Warning: Project #${projectId} not found. Trying fallback.`);
      // If ID is within our expected range, build fallback
      if (numericId === 1 || numericId === 11) {
        project = {
          id: numericId,
          title: numericId === 1 ? "E-Commerce Dashboard (Mock)" : "Enterprise Inventory Manager (Mock)",
          body: "This is fallback description text because the database has not been seeded yet. Please run 'npm run db:seed' to populate MongoDB Atlas.",
          category: numericId === 1 ? "react" : "angular",
          tags: numericId === 1 ? ["React"] : ["Angular"],
          strategy: numericId === 1 ? "SSR" : "ISR",
          color: numericId === 1 ? "#61dafb" : "#dd0031",
          userId: 1,
        };
      } else {
        return NextResponse.json({ error: "Project not found" }, { status: 404 });
      }
    }

    return NextResponse.json(project);
  } catch (err) {
    console.error("Single Project API Error: ", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
