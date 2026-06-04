import { PrismaClient, UserRole, ProjectStatus, TaskStatus } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Admin123!", 10);

  const tenant = await prisma.tenant.upsert({
    where: { slug: "isterlab" },
    update: {},
    create: { name: "Isterlab", slug: "isterlab" }
  });

  await prisma.user.upsert({
    where: { tenantId_email: { tenantId: tenant.id, email: "admin@isterlab.local" } },
    update: {},
    create: {
      tenantId: tenant.id,
      email: "admin@isterlab.local",
      name: "Administrator",
      passwordHash,
      role: UserRole.OWNER
    }
  });

  const project = await prisma.project.create({
    data: {
      tenantId: tenant.id,
      name: "Residence Casablanca Nord",
      city: "Casablanca",
      clientName: "Client Demo",
      budgetGlobal: 2500000,
      status: ProjectStatus.ACTIVE,
      tasks: {
        create: [
          { title: "Etudes techniques", status: TaskStatus.IN_PROGRESS, progress: 45 },
          { title: "Permis et autorisations", status: TaskStatus.PLANNED, progress: 10 },
          { title: "Gros oeuvre", status: TaskStatus.PLANNED, progress: 0 }
        ]
      },
      documents: {
        create: [
          { name: "Plan architectural V1", type: "PLAN", version: 1 },
          { name: "Budget initial", type: "BUDGET", version: 1 }
        ]
      }
    }
  });

  console.log(`Seed completed. Tenant=${tenant.slug}, Project=${project.name}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
