import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

let connectionString = process.env.DATABASE_URL!;
const databaseUrl = new URL(connectionString);
const sslMode = databaseUrl.searchParams.get("sslmode");

if (
  databaseUrl.searchParams.get("uselibpqcompat") !== "true" &&
  ["prefer", "require", "verify-ca"].includes(sslMode ?? "")
) {
  databaseUrl.searchParams.set("sslmode", "verify-full");
  connectionString = databaseUrl.toString();
}

const pool = new PrismaPg({
  connectionString,
  connectionTimeoutMillis: 15000,
});

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient({ adapter: pool });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
