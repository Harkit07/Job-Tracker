import { NextResponse, type NextRequest } from "next/server";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendReminderEmail } from "@/lib/mail";

export async function GET(request: NextRequest) {
  await connection();

  const authHeader = request.headers.get("authorization");

  if (
    process.env.CRON_SECRET &&
    authHeader !== `Bearer ${process.env.CRON_SECRET}`
  ) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const force = searchParams.get("force") === "true";
  const overrideTo = searchParams.get("to")?.trim() || null;

  const now = new Date();
  const in48Hours = new Date(now.getTime() + 48 * 60 * 60 * 1000);

  const [upcomingInterviews, followUps] = await Promise.all([
    prisma.interview.findMany({
      where: force
        ? { completed: false }
        : {
            completed: false,
            scheduledAt: { gte: now, lte: in48Hours },
          },
      include: { application: { include: { user: true } } },
    }),
    prisma.jobApplication.findMany({
      where: force
        ? { followUpEnabled: true }
        : {
            followUpEnabled: true,
            followUpDate: { lte: now },
          },
      include: { user: true },
    }),
  ]);

  const sentTo: string[] = [];
  const errors: { to: string; subject: string; error: string }[] = [];

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  for (const iv of upcomingInterviews) {
    const email = overrideTo || iv.application.user?.email;
    if (!email) continue;

    const subject = `Upcoming Interview: ${iv.application.company} - ${iv.roundName}`;
    try {
      await sendReminderEmail({
        to: email,
        subject,
        title: `Interview Reminder: ${iv.application.company}`,
        body: `Your ${iv.roundName} for ${iv.application.role} is scheduled at ${iv.scheduledAt.toLocaleString()}.`,
        ctaText: "Open Interviews",
        ctaUrl: `${baseUrl}/interviews`,
      });
      sentTo.push(email);
    } catch (err) {
      errors.push({
        to: email,
        subject,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }

  for (const app of followUps) {
    const email = overrideTo || app.user?.email;
    if (!email) continue;

    const subject = `Follow-up Reminder: ${app.company}`;
    try {
      await sendReminderEmail({
        to: email,
        subject,
        title: `Time to follow up with ${app.company}`,
        body: `You applied for ${app.role} and scheduled a follow-up reminder for today.`,
        ctaText: "View Application",
        ctaUrl: `${baseUrl}/applications/${app.id}`,
      });
      sentTo.push(email);
    } catch (err) {
      errors.push({
        to: email,
        subject,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }

  return NextResponse.json({
    ok: true,
    force,
    upcomingInterviews: upcomingInterviews.length,
    followUps: followUps.length,
    emailsSent: sentTo.length,
    sentTo,
    errors,
  });
}
