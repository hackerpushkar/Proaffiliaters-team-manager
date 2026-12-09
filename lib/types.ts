/**
 * ============================================================================
 * HEADER BLOCK: lib/types.ts — Master TypeScript Data Contracts
 * ============================================================================
 * WHAT THIS FILE DOES:
 * Defines the core TypeScript types, interfaces, enums, and state schemas
 * for Proaffiliaters Team & Task Manager.
 *
 * WHY THIS FILE EXISTS:
 * Ensures complete type safety across all three requested product categories:
 * 1) New Upcoming Features (ideas, timeline, priority, voting)
 * 2) Ongoing Projects & Priority-Ordered Tasks (Prowasp bot, P0/P1/P2/P3 ranks)
 * 3) Fix & Updates (bug triage, affected systems, severity, patch logs)
 *
 * HOW IT FITS INTO THE OVERALL WORKFLOW:
 * Consumed by useTaskStore, modal forms, list views, and export/import handlers.
 * ============================================================================
 */

export type FeaturePriority = "low" | "medium" | "high" | "critical";
export type FeatureStatus =
  | "thinking"
  | "research"
  | "ready_to_go"
  | "future_build"
  | "in_progress"
  | "completed";

export interface FeaturePoint {
  id: string;
  title: string;
  completed?: boolean;
  createdAt?: string;
}

export interface FeatureDocument {
  id: string;
  name: string;
  url: string;
  type?: string; // e.g. "doc", "pdf", "link", "spec"
  size?: string;
  uploadedAt?: string;
}

export interface UpcomingFeature {
  id: string;
  name: string;
  description: string;
  targetTimeline: string; // e.g. "Q4 2026", "Nov 2026", "v2.5"
  priority: FeaturePriority;
  status: FeatureStatus;
  author: string;
  votes: number;
  hasVoted?: boolean;
  tags: string[];
  points?: FeaturePoint[];
  documents?: FeatureDocument[];
  notes?: string;
  convertedProjectId?: string;
  order?: number; // Custom drag-and-drop position order
  createdAt: string;
  updatedAt?: string;
}

export type ProjectStatus = "active" | "planning" | "paused" | "completed";

export interface OngoingProject {
  id: string;
  name: string; // e.g. "Prowasp Telegram Bot"
  description: string;
  category: string; // "Automation", "Bot", "Web", "Affiliate Engine"
  lead: string;
  color: string; // Hex or gradient accent
  iconName?: string;
  status: ProjectStatus;
  dueDate?: string; // Optional target completion date (YYYY-MM-DD)
  order?: number; // Custom drag-and-drop position order
  createdAt: string;
  teamMemberEmails?: string[]; // Teammates joined to this project
  pendingInvites?: string[]; // Pending Gmail invites
}

export interface SubProject {
  id: string;
  projectId: string; // Parent OngoingProject.id
  name: string;
  description: string;
  color?: string;
  status: ProjectStatus;
  order?: number;
  createdAt: string;
  updatedAt?: string;
}

export type TaskPriority = "P0" | "P1" | "P2" | "P3"; // P0: Urgent, P1: High, P2: Medium, P3: Low
export type TaskStatus = "backlog" | "todo" | "in_progress" | "review" | "done";

export interface SubtaskItem {
  id: string;
  title: string;
  completed: boolean;
}

export interface ProjectTask {
  id: string;
  projectId: string; // foreign key to OngoingProject (or "personal" for My Tasks)
  subProjectId?: string; // optional foreign key to SubProject within the parent project
  isPersonal?: boolean;
  name: string;
  description: string;
  priority: TaskPriority;
  priorityRank: number; // strictly 1, 2, 3... within the project for priority-wise ordering
  status: TaskStatus;
  assignee: {
    name: string;
    avatar: string;
    role: string;
  };
  assigneeEmail?: string; // Direct email link for "My Tasks" filtering
  dueDate: string;
  subtasks: SubtaskItem[];
  tags: string[];
  createdAt: string;
  updatedAt?: string;
}

export type FixSeverity = "critical" | "major" | "minor" | "patch";
export type FixStatus = "reported" | "investigating" | "fixing" | "verified" | "deployed";

export interface FixUpdate {
  id: string;
  name: string; // Problem or patch title
  description: string; // Detailed description & root cause
  affectedComponent: string; // e.g. "Telegram Worker Bot", "Amazon Scraper", "Payment Webhook"
  severity: FixSeverity;
  status: FixStatus;
  reportedBy: string;
  assignee?: string;
  resolutionNotes: string;
  versionTag: string; // e.g. "v2.1.2"
  createdAt: string;
  resolvedAt?: string;
}

export type MemberAccessLevel = "admin" | "lead" | "developer" | "ops" | "viewer";
export type MemberStatus = "active" | "invited" | "inactive";

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  password?: string; // Admin-provisioned credential for employee login
  role: string;
  avatar: string;
  accessLevel: MemberAccessLevel;
  status: MemberStatus;
  skills: string[];
  joinedAt: string;
  bio?: string;
  telegramHandle?: string;
}

export type InvitationStatus = "pending" | "accepted" | "declined";

export interface ProjectInvitation {
  id: string;
  projectId: string;
  projectName: string;
  projectColor: string;
  inviterName: string;
  inviterEmail: string;
  inviteeEmail: string;
  status: InvitationStatus;
  createdAt: string;
  respondedAt?: string;
}

// ============================================================================
// CONTENT MANAGER TYPES & INTERFACES (Organic Videos & Paid Ads)
// ============================================================================

export type ContentType = "organic" | "ad";

export type OrganicContentStatus =
  | "researching"
  | "scripting"
  | "shooting"
  | "editing"
  | "review"
  | "public";

export type AdContentStatus =
  | "researching"
  | "scripting"
  | "shooting"
  | "checking"
  | "reviews"
  | "live";

export type ContentStatus = OrganicContentStatus | AdContentStatus;

export type ContentPlatform =
  | "YouTube"
  | "Instagram Reels"
  | "YouTube Shorts"
  | "Telegram"
  | "Facebook Ads"
  | "Google Ads"
  | "Twitter/X"
  | "Website"
  | "Other";

export interface ScriptAttachment {
  name: string;
  type?: string;
  url: string;
  size?: string;
  format?: "docs" | "pdf" | "image" | "link";
}

export interface ContentStats {
  views?: string;
  likes?: string;
  comments?: string;
  clicks?: string;
  spend?: string;
  conversions?: string;
  roas?: string;
  cpc?: string;
  impressions?: string;
  customNotes?: string;
  updatedAt?: string;
}

export interface ContentItem {
  id: string;
  type: ContentType;
  title: string;
  description?: string;
  startDate: string;
  endDate: string;
  status: ContentStatus;
  platform?: ContentPlatform;
  assignee?: {
    name: string;
    avatar: string;
    role?: string;
  };
  assigneeEmail?: string;
  scriptUrl?: string;
  scriptAttachment?: ScriptAttachment;
  stats?: ContentStats;
  rawFootageUrl?: string;
  publishedUrl?: string;
  notes?: string;
  isArchived?: boolean;
  createdAt: string;
  updatedAt?: string;
  completedAt?: string;
}

export type IdeaCategory =
  | "Growth"
  | "Product"
  | "Automation"
  | "Marketing"
  | "UI/UX"
  | "Internal Tool"
  | "Other";

export type IdeaStatus =
  | "brainstorming"
  | "under_review"
  | "planned"
  | "converted"
  | "archived";

export interface IdeaRemark {
  id: string;
  authorName: string;
  authorAvatar: string;
  authorEmail?: string;
  text: string;
  createdAt: string;
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  category: IdeaCategory;
  status: IdeaStatus;
  initialRemark?: string;
  author: {
    name: string;
    avatar: string;
    email?: string;
    role?: string;
  };
  upvotes: string[];
  remarks: IdeaRemark[];
  tags?: string[];
  convertedFeatureId?: string;
  createdAt: string;
  updatedAt?: string;
}

export type ActiveTab =
  | "projects"
  | "features"
  | "fixes"
  | "overview"
  | "tasks"
  | "members"
  | "content"
  | "ideas";

/**
 * ============================================================================
 * FOOTER BLOCK: lib/types.ts Implementation Notes & Caveats
 * ============================================================================
 * - Workflow & Execution: Shared type layer used across both client state & UI components.
 * - Data Movement: Mirrored to localStorage JSON serialization.
 * - Key Exports: UpcomingFeature, OngoingProject, ProjectTask, FixUpdate, TeamMember.
 * - Caveats: Do not rename priority or status keys without migrating stored JSON values.
 * ============================================================================
 */
