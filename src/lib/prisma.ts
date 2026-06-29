import { PrismaClient } from "@/src/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

// Next.js hot-reloads modules in dev, which would create a new PrismaClient on
// every reload and exhaust the database connections. We cache one instance on
// globalThis so reloads reuse it.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

// Prisma 7 talks to the database through a driver adapter, not a schema URL.
const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
