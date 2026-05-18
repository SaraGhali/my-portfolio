import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Project from "@/models/Project";

export async function GET(request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

    const query = {};
    if (category) {
      query.category = category;
    }

    let projects = await Project.find(query).sort({ id: 1 });

    // Graceful fallback if database is empty/not seeded yet
    if (projects.length === 0) {
      console.warn("⚠️ Warning: No projects found in database. Returning fallback projects.");
      const fallbackReact = [
        { id: 1, title: "E-Commerce Dashboard (Mock)", body: "Dashboard build (Database not seeded yet)", category: "react", tags: ["React"], strategy: "SSR", color: "#61dafb", userId: 1 },
        { id: 2, title: "Task Management Web App (Mock)", body: "Task app (Database not seeded yet)", category: "react", tags: ["React"], strategy: "SSR", color: "#61dafb", userId: 1 },
      ];
      const fallbackAngular = [
        { id: 11, title: "Enterprise Inventory Manager (Mock)", body: "Inventory system (Database not seeded yet)", category: "angular", tags: ["Angular"], strategy: "ISR", color: "#dd0031", userId: 1 },
      ];

      if (category === "react") projects = fallbackReact;
      else if (category === "angular") projects = fallbackAngular;
      else projects = [...fallbackReact, ...fallbackAngular];
    }

    return NextResponse.json(projects);
  } catch (err) {
    console.error("Projects API Error: ", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
