import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function getDashboardStats() {
  const session = await auth();
  let userId: string | null = null;

  if (session?.user?.email) {
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true },
    });
    userId = user?.id ?? null;
  }

  const [applications, upcomingInterviews] = await Promise.all([
    prisma.jobApplication.findMany({
      where: userId ? { userId } : undefined,
      orderBy: { appliedAt: "desc" },
      include: { interviews: true },
    }),
    prisma.interview.findMany({
      where: {
        completed: false,
        ...(userId ? { application: { userId } } : {}),
      },
      orderBy: { scheduledAt: "asc" },
      take: 5,
      include: { application: { select: { company: true, role: true } } },
    }),
  ]);

  const total = applications.length;
  const byStatus = {
    Wishlist: applications.filter((a) => a.status === "Wishlist").length,
    Applied: applications.filter((a) => a.status === "Applied").length,
    Interview: applications.filter((a) => a.status === "Interview").length,
    Offer: applications.filter((a) => a.status === "Offer").length,
    Rejected: applications.filter((a) => a.status === "Rejected").length,
  };

  const responseRate =
    total > 0
      ? Math.round(
          ((byStatus.Interview + byStatus.Offer + byStatus.Rejected) / total) *
            100,
        )
      : 0;
  const interviewRate =
    total > 0
      ? Math.round(((byStatus.Interview + byStatus.Offer) / total) * 100)
      : 0;

  const byJobType = {
    Remote: applications.filter((a) => a.jobType === "Remote").length,
    Hybrid: applications.filter((a) => a.jobType === "Hybrid").length,
    Onsite: applications.filter((a) => a.jobType === "Onsite").length,
  };

  const bySource = {
    LinkedIn: applications.filter((a) => a.source === "LinkedIn").length,
    Direct: applications.filter((a) => a.source === "Direct").length,
    Referral: applications.filter((a) => a.source === "Referral").length,
    GitHub: applications.filter((a) => a.source === "GitHub").length,
  };

  const now = new Date();
  const weeks = Array.from({ length: 6 }).map((_, idx) => {
    const weekIndex = 5 - idx;
    const start = new Date(now);
    start.setDate(now.getDate() - weekIndex * 7 - 6);
    const end = new Date(now);
    end.setDate(now.getDate() - weekIndex * 7);
    return {
      label: `Week ${idx + 1}`,
      count: applications.filter(
        (a) => a.appliedAt >= start && a.appliedAt <= end,
      ).length,
    };
  });

  return {
    total,
    byStatus,
    responseRate,
    interviewRate,
    offersCount: byStatus.Offer,
    upcomingInterviews,
    byJobType,
    bySource,
    weeks,
  };
}
