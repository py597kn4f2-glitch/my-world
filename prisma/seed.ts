import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const workspace = await prisma.workspace.upsert({
    where: { id: "my-world-default" },
    update: {},
    create: { id: "my-world-default", name: "MY WORLD" },
  });
  const projects = [
    ["Wonderfield", "Children’s learning ecosystem", "Product definition", 24],
    ["Nursery & School Finder", "Education discovery platform", "Research", 18],
    ["LANGROWINTEL", "Property intelligence", "Product architecture", 31],
    ["CORE / CoreFlow", "Beauty business SaaS", "Concept", 10],
    ["MY WORLD", "Personal platform", "Foundation", 42],
  ] as const;
  for (const [name, category, stage, progress] of projects) {
    await prisma.project.upsert({
      where: { id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-") },
      update: { category, stage, progress, workspaceId: workspace.id },
      create: { id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), name, category, stage, progress, workspaceId: workspace.id },
    });
  }
}
main().finally(() => prisma.$disconnect());
