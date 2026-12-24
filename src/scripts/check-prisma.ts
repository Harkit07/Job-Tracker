import "dotenv/config";
import { prisma } from "../lib/prisma";

async function main() {
  const rows = await prisma.$queryRaw<
    { ok: number; db: string; now: Date }[]
  >`SELECT 1 AS ok, current_database() AS db, now() AS now`;

  console.log("✅ Connected:", rows[0]);

  const users = await prisma.user.count();
  const apps = await prisma.jobApplication.count();
  const interviews = await prisma.interview.count();

  console.log({ users, apps, interviews });
}

main()
  .catch((err) => {
    console.error("❌ DB check failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
