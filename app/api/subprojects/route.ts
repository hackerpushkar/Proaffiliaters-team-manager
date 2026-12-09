/**
 * ============================================================================
 * HEADER BLOCK: app/api/subprojects/route.ts — Sub-Project Management API
 * ============================================================================
 * WHAT THIS FILE DOES:
 * Provides CRUD endpoints for Sub-Projects nested inside Ongoing Projects:
 * - GET: Returns sub-projects from MongoDB (optionally filtered by ?projectId=)
 * - POST: Creates a new sub-project linked to a parent project
 * - PUT: Updates sub-project details (name, description, color, status, order)
 * - DELETE: Deletes a sub-project and cascades deletion to its tasks
 *
 * WHY THIS FILE EXISTS:
 * Persists sub-project organization in MongoDB alongside parent projects and tasks.
 *
 * HOW IT FITS INTO THE OVERALL WORKFLOW:
 * Called by useTaskStore when creating, updating, or deleting sub-projects.
 * ============================================================================
 */

import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { SubProjectModel } from "@/models/SubProject";
import { TaskModel } from "@/models/Task";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const projectId = searchParams.get("projectId");
    const query = projectId ? { projectId } : {};
    const subProjects = await SubProjectModel.find(query).sort({ order: 1, createdAt: 1 }).lean();
    return NextResponse.json({ success: true, data: subProjects });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch sub-projects" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();

    if (!body.projectId || !body.name) {
      return NextResponse.json(
        { success: false, message: "Parent projectId and sub-project name are required" },
        { status: 400 }
      );
    }

    const subProjectId = body.id || `subproj-${Date.now()}`;
    const newSubProject = await SubProjectModel.create({
      id: subProjectId,
      projectId: body.projectId,
      name: body.name,
      description: body.description || "",
      color: body.color || "#5268f6",
      status: body.status || "active",
      order: typeof body.order === "number" ? body.order : 0,
      createdAt: body.createdAt || new Date().toISOString().split("T")[0],
    });

    return NextResponse.json({
      success: true,
      message: "Sub-project created in database",
      data: newSubProject,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to create sub-project" },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Sub-project ID is required" },
        { status: 400 }
      );
    }

    updates.updatedAt = new Date().toISOString().split("T")[0];

    const updated = await SubProjectModel.findOneAndUpdate(
      { id },
      { $set: updates },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Sub-project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Sub-project updated successfully",
      data: updated,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to update sub-project" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Sub-project ID query param is required" },
        { status: 400 }
      );
    }

    await connectToDatabase();
    await SubProjectModel.findOneAndDelete({ id });
    await TaskModel.deleteMany({ subProjectId: id });

    return NextResponse.json({
      success: true,
      message: "Sub-project and associated tasks removed from database",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to delete sub-project" },
      { status: 500 }
    );
  }
}

/**
 * ============================================================================
 * FOOTER BLOCK: app/api/subprojects/route.ts Implementation Notes & Caveats
 * ============================================================================
 * - Workflow & Execution: Direct MongoDB operations with cascade deletion of child tasks.
 * - Data Movement: Mirrors app/api/projects/route.ts contract.
 * - Key Exports & Dependencies: GET, POST, PUT, DELETE route handlers.
 * - Caveats to Avoid Regressions: Deleting a sub-project removes tasks with matching subProjectId.
 * ============================================================================
 */
