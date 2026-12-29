import "dotenv/config";
import { prisma } from "../lib/prisma";

async function main() {
  // 1. Update user to your real Gmail
  const user = await prisma.user.upsert({
    where: { email: "harkitsinghsran0777@gmail.com" },
    update: { emailReminders: true, dailySummary: true },
    create: {
      email: "harkitsinghsran0777@gmail.com",
      name: "Harkit Singh",
      role: "MCA Student / Job Seeker",
      emailReminders: true,
      dailySummary: true,
    },
  });

  // 2. Attach all applications to this user
  await prisma.jobApplication.updateMany({
    data: { userId: user.id },
  });

  // 3. Move an interview to ~24h from now (inside 48h window)
  const firstInterview = await prisma.interview.findFirst({
    orderBy: { createdAt: "asc" },
  });

  if (firstInterview) {
    await prisma.interview.update({
      where: { id: firstInterview.id },
      data: {
        completed: false,
        scheduledAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
    });
  }

  // 4. Set followUpDate in the past for a couple of applications
  const apps = await prisma.jobApplication.findMany({ take: 2 });
  for (const app of apps) {
    await prisma.jobApplication.update({
      where: { id: app.id },
      data: {
        followUpEnabled: true,
        followUpDate: new Date(Date.now() - 60 * 60 * 1000), // 1 hour ago
      },
    });
  }

  console.log("✅ Reminder test data ready for", user.email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
