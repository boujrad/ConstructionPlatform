import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { CreateProjectDto } from "./dto/create-project.dto";

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.project.findMany({
      orderBy: { createdAt: "desc" },
      include: { tasks: true, documents: true, tenant: true }
    });
  }

  findOne(id: string) {
    return this.prisma.project.findUnique({
      where: { id },
      include: { tasks: true, documents: true, tenant: true }
    });
  }

  create(dto: CreateProjectDto) {
    return this.prisma.project.create({
      data: {
        tenantId: dto.tenantId,
        name: dto.name,
        city: dto.city,
        address: dto.address,
        clientName: dto.clientName,
        budgetGlobal: dto.budgetGlobal ?? 0
      }
    });
  }
}
