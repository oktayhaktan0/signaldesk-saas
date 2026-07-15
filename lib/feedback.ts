import { z } from "zod";

export const feedbackSchema = z.object({
  title: z.string().trim().min(3).max(120),
  description: z.string().trim().min(10).max(2_000),
  category: z.enum(["FEATURE", "BUG", "IMPROVEMENT"]),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).default("MEDIUM"),
});

export type FeedbackInput = z.infer<typeof feedbackSchema>;

export function calculateFeedbackScore(
  votes: number,
  priority: FeedbackInput["priority"],
  status: "OPEN" | "PLANNED" | "IN_PROGRESS" | "SHIPPED",
): number {
  const priorityWeight = { LOW: 1, MEDIUM: 2, HIGH: 4, CRITICAL: 8 }[priority];
  const statusWeight = { OPEN: 1, PLANNED: 0.8, IN_PROGRESS: 0.5, SHIPPED: 0.1 }[status];
  return Math.round((Math.log2(votes + 1) * priorityWeight * statusWeight + Number.EPSILON) * 100) / 100;
}

export const demoFeedback = [
  { id: "fb_01", title: "Bulk export for quarterly reviews", category: "FEATURE", priority: "HIGH", status: "PLANNED", votes: 84 },
  { id: "fb_02", title: "Slack notifications for status changes", category: "IMPROVEMENT", priority: "MEDIUM", status: "IN_PROGRESS", votes: 61 },
  { id: "fb_03", title: "SAML SSO for enterprise workspaces", category: "FEATURE", priority: "CRITICAL", status: "OPEN", votes: 47 },
] as const;
