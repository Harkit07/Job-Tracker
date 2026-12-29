import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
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
  await connection();
  const session = await auth();
  const user = session?.user?.email
    ? await prisma.user.findUnique({ where: { email: session.user.email } })
    : null;

  const apps = await prisma.jobApplication.findMany({
    where: user ? { userId: user.id } : undefined,
    orderBy: [{ position: "asc" }, { createdAt: "desc" }],
    include: { interviews: true },
  });

  const cards: BoardCard[] = apps.map((app) => {
    const upcoming = app.interviews
      .filter((i) => !i.completed)
      .sort((a, b) => a.scheduledAt.getTime() - b.scheduledAt.getTime())[0];

    return {
      id: app.id,
      company: app.company,
      role: app.role,
      location: app.location ?? undefined,
      source: app.source,
      salary:
        app.salaryMin != null && app.salaryMax != null
          ? `$${Math.round(app.salaryMin / 1000)}k-$${Math.round(app.salaryMax / 1000)}k`
          : app.salaryMin != null
            ? `$${Math.round(app.salaryMin / 1000)}k`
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
      nextInterview: upcoming
        ? `${upcoming.roundName} • ${upcoming.scheduledAt.toLocaleDateString("en-US", { month: "short", day: "2-digit" })}`
        : undefined,
      followUpCount: app.interviews.length,
      logoBg: "bg-blue-600 text-white",
      logoText: app.company.charAt(0).toUpperCase(),
      applicationDate: app.appliedAt.toISOString().split("T")[0]!,
      salaryMin: app.salaryMin ?? undefined,
      salaryMax: app.salaryMax ?? undefined,
      jobUrl: app.jobUrl ?? "",
      jobType: app.jobType as BoardCard["jobType"],
      notes: app.notes ?? "",
      followUpDate: app.followUpDate
        ? app.followUpDate.toISOString().split("T")[0]!
        : "",
    };
  });

  return <BoardContent cards={cards} />;
}
