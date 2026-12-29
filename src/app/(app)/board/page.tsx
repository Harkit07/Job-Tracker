import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { BoardContent, type BoardCard } from "./BoardContent";

const fallback = <div className="min-h-screen bg-[#060913]" />;

export default function ApplicationBoardPage() {
  return (
    <Suspense fallback={fallback}>
      <BoardData />
    </Suspense>
  );
}

async function BoardData() {
  await connection(); // fetch on each request, not once at build time

  const apps = await prisma.jobApplication.findMany({
    orderBy: [{ position: "asc" }, { createdAt: "desc" }],
  });

  const cards: BoardCard[] = apps.map((app) => ({
    id: app.id,
    company: app.company,
    role: app.role,
    location: app.location ?? undefined,
    source: app.source,
    salary:
      app.salaryMin != null && app.salaryMax != null
        ? `$${app.salaryMin / 1000}k-$${app.salaryMax / 1000}k`
        : undefined,
    tags: [app.jobType],
    status: app.status as BoardCard["status"],
    footerType: "applied",
    footerText: `Applied ${app.appliedAt.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      timeZone: "UTC",
    })}`,
    note: app.notes ?? undefined,
    logoBg: "bg-blue-600 text-white",
    logoText: app.company.charAt(0).toUpperCase(),
  }));

  return <BoardContent cards={cards} />;
}
