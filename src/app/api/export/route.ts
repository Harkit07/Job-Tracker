import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const apps = await prisma.jobApplication.findMany({
    orderBy: { appliedAt: "desc" },
  });

  const header = [
    "Company",
    "Role",
    "Status",
    "Job Type",
    "Location",
    "Salary Min",
    "Salary Max",
    "Source",
    "Applied Date",
    "Notes",
  ];

  const rows = apps.map((a) =>
    [
      a.company,
      a.role,
      a.status,
      a.jobType,
      a.location ?? "",
      a.salaryMin ?? "",
      a.salaryMax ?? "",
      a.source,
      a.appliedAt.toISOString().split("T")[0],
      (a.notes ?? "").replace(/"/g, '""'),
    ]
      .map((v) => `"${v}"`)
      .join(","),
  );

  const csv = [header.join(","), ...rows].join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="job-applications.csv"',
    },
  });
}
