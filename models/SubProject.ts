/**
 * ============================================================================
 * HEADER BLOCK: models/SubProject.ts — MongoDB Schema for Project Sub-Projects
 * ============================================================================
 * WHAT THIS FILE DOES:
 * Defines the Mongoose model for Sub-Projects nested inside Ongoing Projects.
 * Stores sub-project metadata, parent projectId link, accent color, status, and order.
 *
 * WHY THIS FILE EXISTS:
 * Enables teams to organize large projects into focused sub-modules while keeping
 * top-level projects clean in MongoDB.
 *
 * HOW IT FITS INTO THE OVERALL WORKFLOW:
 * Imported by /app/api/subprojects, /app/api/projects, and /app/api/sync routes.
 * ============================================================================
 */

import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISubProjectDocument extends Document {
  id: string;
  projectId: string;
  name: string;
  description: string;
  color?: string;
  status: string;
  order?: number;
  createdAt: string;
  updatedAt?: string;
}

const SubProjectSchema = new Schema<ISubProjectDocument>(
  {
    id: { type: String, required: true, unique: true, index: true },
    projectId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    description: { type: String, default: "" },
    color: { type: String, default: "#5268f6" },
    status: {
      type: String,
      enum: ["active", "planning", "paused", "completed"],
      default: "active",
      index: true,
    },
    order: { type: Number, default: 0, index: true },
    createdAt: { type: String, default: () => new Date().toISOString().split("T")[0] },
    updatedAt: { type: String },
  },
  { timestamps: true }
);

export const SubProjectModel: Model<ISubProjectDocument> =
  mongoose.models.SubProject || mongoose.model<ISubProjectDocument>("SubProject", SubProjectSchema);

/**
 * ============================================================================
 * FOOTER BLOCK: models/SubProject.ts Implementation Notes & Caveats
 * ============================================================================
 * - Workflow & Execution: Indexed by id and projectId for fast parent-scoped queries.
 * - Data Movement: Synced via /api/subprojects and /api/sync.
 * - Key Exports & Dependencies: SubProjectModel, ISubProjectDocument.
 * - Caveats to Avoid Regressions: Keep status enum aligned with ProjectModel.
 * ============================================================================
 */
