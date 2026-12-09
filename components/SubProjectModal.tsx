/**
 * ============================================================================
 * HEADER BLOCK: components/SubProjectModal.tsx — Sub-Project Slide-Over Drawer
 * ============================================================================
 * WHAT THIS FILE DOES:
 * Provides a right-side slide-over drawer to create or edit a Sub-Project
 * inside an Ongoing Project:
 * - Glides in from the right edge matching ProjectModal & TaskModal
 * - Sub-Project Name & Scope Description
 * - Status selector (Active, On Hold, Planning, Completed)
 * - Brand Accent Color picker
 *
 * WHY THIS FILE EXISTS:
 * Allows team members to organize large projects into focused sub-projects
 * directly from the "+ Sub-Project" button next to "Share".
 *
 * HOW IT FITS INTO THE OVERALL WORKFLOW:
 * Calls addSubProject or updateSubProject in useTaskStore.
 * ============================================================================
 */

"use client";

import React, { useState, useEffect } from "react";
import { X, FolderPlus, Check, Palette } from "lucide-react";
import { useTaskStore } from "@/lib/store";
import { ProjectStatus, SubProject } from "@/lib/types";

interface SubProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
  projectName?: string;
  subProjectToEdit?: SubProject | null;
}

const COLOR_OPTIONS = [
  { label: "Indigo", value: "#5268f6" },
  { label: "Purple", value: "#7c3aed" },
  { label: "Cyan", value: "#06b6d4" },
  { label: "Emerald", value: "#10b981" },
  { label: "Rose", value: "#ef4444" },
  { label: "Amber", value: "#f59e0b" },
];

export const SubProjectModal: React.FC<SubProjectModalProps> = ({
  isOpen,
  onClose,
  projectId,
  projectName,
  subProjectToEdit,
}) => {
  const { addSubProject, updateSubProject } = useTaskStore();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("#5268f6");
  const [status, setStatus] = useState<ProjectStatus>("active");

  useEffect(() => {
    if (subProjectToEdit) {
      setName(subProjectToEdit.name);
      setDescription(subProjectToEdit.description);
      setColor(subProjectToEdit.color || "#5268f6");
      setStatus(subProjectToEdit.status);
    } else {
      setName("");
      setDescription("");
      setColor("#5268f6");
      setStatus("active");
    }
  }, [subProjectToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (subProjectToEdit) {
      updateSubProject(subProjectToEdit.id, {
        name: name.trim(),
        description: description.trim(),
        color,
        status,
      });
    } else {
      addSubProject({
        projectId,
        name: name.trim(),
        description: description.trim(),
        color,
        status,
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs animate-fadeIn">
      <div
        className="w-full max-w-lg bg-card border-l border-border shadow-2xl h-full flex flex-col animate-slideInRight"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Line */}
        <div
          className="h-1.5 w-full shrink-0"
          style={{
            background: `linear-gradient(90deg, ${color}, #9b5cf5)`,
          }}
        />

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-sm"
              style={{ backgroundColor: color }}
            >
              <FolderPlus size={18} />
            </div>
            <div>
              <h2 className="font-heading font-extrabold text-base text-foreground leading-tight">
                {subProjectToEdit ? "Edit Sub-Project" : "New Sub-Project"}
              </h2>
              <p className="text-[11px] text-muted-foreground">
                {projectName ? `Inside ${projectName}` : "Organize project tasks into a dedicated module"}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* Name */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
              Sub-Project Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Pricing Plans UI, Telegram Bot Worker..."
              required
              autoFocus
              className="w-full px-3.5 py-2.5 rounded-xl bg-muted/50 border border-border text-sm font-semibold text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
              Description & Scope
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="What deliverables belong in this sub-project?"
              className="w-full px-3.5 py-2.5 rounded-xl bg-muted/50 border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
              Status
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(
                [
                  { id: "active", label: "Active" },
                  { id: "paused", label: "On Hold" },
                  { id: "planning", label: "Planning" },
                  { id: "completed", label: "Done" },
                ] as { id: ProjectStatus; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStatus(opt.id)}
                  className={`py-2 px-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    status === opt.id
                      ? "bg-primary text-white border-primary shadow-xs"
                      : "bg-muted/40 text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Color Accent */}
          <div>
            <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
              <Palette size={12} />
              <span>Accent Color</span>
            </label>
            <div className="flex items-center gap-2.5">
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setColor(c.value)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform cursor-pointer ${
                    color === c.value ? "scale-110 ring-2 ring-offset-2 ring-offset-card ring-primary" : "hover:scale-105"
                  }`}
                  style={{ backgroundColor: c.value }}
                  title={c.label}
                >
                  {color === c.value && <Check size={14} className="text-white" />}
                </button>
              ))}
            </div>
          </div>
        </form>

        {/* Sticky Footer */}
        <div className="px-6 py-4 border-t border-border bg-muted/20 flex items-center justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!name.trim()}
            className="px-5 py-2 rounded-xl bg-primary hover:bg-[#3d50df] disabled:opacity-50 text-white text-xs font-bold shadow-[0_5px_13px_rgba(82,104,246,0.25)] transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Check size={14} />
            <span>{subProjectToEdit ? "Save Changes" : "Create Sub-Project"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * ============================================================================
 * FOOTER BLOCK: components/SubProjectModal.tsx Implementation Notes & Caveats
 * ============================================================================
 * - Workflow & Execution: Right-side drawer for creating/editing SubProject items.
 * - Data Movement: Calls addSubProject / updateSubProject on useTaskStore.
 * - Key Exports & Dependencies: SubProjectModal.
 * - Caveats to Avoid Regressions: Keep drawer animation classes aligned with ProjectModal.
 * ============================================================================
 */
