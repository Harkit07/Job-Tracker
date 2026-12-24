import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  // Clean existing data (safe for development)
  await prisma.interview.deleteMany();
  await prisma.jobApplication.deleteMany();
  await prisma.user.deleteMany();

  // 1. Create demo user
  const user = await prisma.user.create({
    data: {
      name: "Harkit Singh",
      email: "harkit@example.com",
      role: "MCA Student / Job Seeker",
    },
  });

  // 2. Create applications across all Kanban columns
  const uber = await prisma.jobApplication.create({
    data: {
      userId: user.id,
      company: "Uber",
      role: "Software Engineer I",
      location: "San Francisco, CA (Hybrid)",
      jobType: "Onsite",
      status: "Interview",
      position: 1000,
      salaryMin: 130000,
      salaryMax: 155000,
      jobUrl: "https://uber.com/careers",
      source: "Referral",
      notes:
        "Requires strong Next.js App Router, TypeScript, React Server Components. Referral from John Doe.",
      appliedAt: new Date("2026-10-04"),
    },
  });

  const vercel = await prisma.jobApplication.create({
    data: {
      userId: user.id,
      company: "Vercel",
      role: "Frontend Engineer",
      location: "San Francisco, CA / Remote",
      jobType: "Remote",
      status: "Wishlist",
      position: 1000,
      salaryMin: 120000,
      salaryMax: 140000,
      jobUrl: "https://vercel.com/careers/nextjs-engineer",
      source: "LinkedIn",
      notes: "Strong Next.js and edge runtime focus.",
      appliedAt: new Date("2026-10-15"),
    },
  });

  await prisma.jobApplication.createMany({
    data: [
      {
        userId: user.id,
        company: "Stripe",
        role: "Next.js Developer",
        location: "Hybrid",
        jobType: "Hybrid",
        status: "Applied",
        position: 1000,
        salaryMin: 130000,
        source: "Direct",
        appliedAt: new Date("2026-10-12"),
      },
      {
        userId: user.id,
        company: "Razorpay",
        role: "Full Stack Developer",
        location: "Bangalore, India",
        jobType: "Onsite",
        status: "Interview",
        position: 2000,
        salaryMin: 110000,
        salaryMax: 145000,
        source: "LinkedIn",
        appliedAt: new Date("2026-10-10"),
      },
      {
        userId: user.id,
        company: "Neon",
        role: "Software Engineer",
        location: "Remote",
        jobType: "Remote",
        status: "Wishlist",
        position: 2000,
        salaryMin: 100000,
        salaryMax: 120000,
        source: "GitHub",
        appliedAt: new Date("2026-10-14"),
      },
      {
        userId: user.id,
        company: "Vercel",
        role: "Full Stack Engineer",
        location: "Remote",
        jobType: "Remote",
        status: "Offer",
        position: 1000,
        salaryMin: 125000,
        salaryMax: 145000,
        source: "LinkedIn",
        notes: "Offer received: $135k",
        appliedAt: new Date("2026-09-28"),
      },
      {
        userId: user.id,
        company: "Google",
        role: "Software Engineer",
        location: "Onsite",
        jobType: "Hybrid",
        status: "Rejected",
        position: 1000,
        salaryMin: 160000,
        source: "Direct",
        appliedAt: new Date("2026-09-15"),
      },
    ],
  });

  // 3. Create interviews for Uber
  await prisma.interview.createMany({
    data: [
      {
        applicationId: uber.id,
        roundName: "Round 1: Initial Screen",
        interviewer: "Jane Doe (Staff Engineer)",
        scheduledAt: new Date("2026-10-08T14:00:00Z"),
        prepNotes:
          "15 min call, talked about Next.js and SQL experience. Feedback: Strong candidate.",
        completed: true,
      },
      {
        applicationId: uber.id,
        roundName: "Round 2: Technical / Coding",
        interviewer: "Alex Smith (Engineering Manager)",
        scheduledAt: new Date("2026-10-18T14:00:00Z"),
        meetingUrl: "https://zoom.us/j/123456789",
        prepNotes:
          "Focus on DSA, system architecture, and dnd-kit state management.",
        completed: false,
      },
    ],
  });

  // 4. Create interview for Vercel
  await prisma.interview.create({
    data: {
      applicationId: vercel.id,
      roundName: "Round 1: System Design",
      interviewer: "Sarah Connor",
      scheduledAt: new Date("2026-10-20T10:00:00Z"),
      meetingUrl: "https://meet.google.com/abc-defg-hij",
      prepNotes: "Review PostgreSQL query optimization & Prisma transactions.",
      completed: false,
    },
  });

  console.log("✅ Seed completed successfully");
}

main()
  .catch((err) => {
    console.error("❌ Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
