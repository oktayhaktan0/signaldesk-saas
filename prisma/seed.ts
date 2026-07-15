import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

await prisma.feedback.createMany({
  data: [
    { title: "Bulk export for quarterly reviews", description: "Export filtered feedback as CSV for stakeholder reviews.", category: "FEATURE", priority: "HIGH", status: "PLANNED", votes: 84 },
    { title: "Slack notifications for status changes", description: "Notify subscribed channels when a request moves on the roadmap.", category: "IMPROVEMENT", priority: "MEDIUM", status: "IN_PROGRESS", votes: 61 },
    { title: "SAML SSO for enterprise workspaces", description: "Support identity-provider initiated sign-in and enforced SSO policies.", category: "FEATURE", priority: "CRITICAL", status: "OPEN", votes: 47 },
  ],
  skipDuplicates: true,
});

await prisma.$disconnect();
