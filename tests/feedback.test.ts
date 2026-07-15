import { describe, expect, it } from "vitest";
import { calculateFeedbackScore, feedbackSchema } from "../lib/feedback";

describe("feedback domain", () => {
  it("validates well-formed feedback", () => {
    const result = feedbackSchema.safeParse({ title: "Add dark mode", description: "Provide a dark theme for dashboard users.", category: "FEATURE", priority: "HIGH" });
    expect(result.success).toBe(true);
  });

  it("rejects incomplete feedback", () => {
    expect(feedbackSchema.safeParse({ title: "No", description: "short", category: "FEATURE" }).success).toBe(false);
  });

  it("prioritizes critical open feedback", () => {
    expect(calculateFeedbackScore(20, "CRITICAL", "OPEN")).toBeGreaterThan(calculateFeedbackScore(20, "LOW", "OPEN"));
    expect(calculateFeedbackScore(20, "HIGH", "OPEN")).toBeGreaterThan(calculateFeedbackScore(20, "HIGH", "SHIPPED"));
  });
});
