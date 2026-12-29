import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const [interviews, applications] = await Promise.all([
    prisma.interview.findMany({
      orderBy: { scheduledAt: "asc" },
      include: {
        application: { select: { id: true, company: true, role: true } },
      },
    }),
    prisma.jobApplication.findMany({
      select: { id: true, company: true, role: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return NextResponse.json({ interviews, applications });
}
