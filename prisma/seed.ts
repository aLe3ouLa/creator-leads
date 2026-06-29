import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

const leads = [
  { id: "1", name: "Aesop", niche: "Skincare", fitScore: 92, status: "new" },
  { id: "2", name: "Aether Apparel", niche: "Outdoor", fitScore: 81, status: "approved" },
  { id: "3", name: "Lumen Coffee", niche: "Cafe", fitScore: 74, status: "new" },
  { id: "4", name: "Maru Ceramics", niche: "Homeware", fitScore: 88, status: "approved" },
  { id: "5", name: "Vela Travel", niche: "Travel", fitScore: 69, status: "new" },
];

async function main() {
  for (const lead of leads) {
    // upsert = create if missing, otherwise leave it (safe to run repeatedly).
    await prisma.lead.upsert({
      where: { id: lead.id },
      update: {},
      create: lead,
    });
  }
  console.log(`Seeded ${leads.length} leads.`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (err) => {
    console.error(err);
    await prisma.$disconnect();
    process.exit(1);
  });
