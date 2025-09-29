import { Injectable } from '@nestjs/common';
import { PrismaService } from '../lib/prisma/prisma.service';

@Injectable()
export class UserRoleService {
  constructor(private prisma: PrismaService) { }

  async assignRole(data: { user_id: string; role_id: number; industry_id: number }) {
    const { user_id, role_id, industry_id } = data;


    await this.prisma.userRole.deleteMany({ where: { userId: user_id } });


    return this.prisma.userRole.create({
      data: { userId: user_id, roleId: role_id, industryId: industry_id },
    });




  }

  async listAssignments() {
    const now = new Date();

    const assignments = await this.prisma.userRole.findMany({
      where: { expiresAt: { gt: now } },
    });

    // Manual "populate"
    return Promise.all(
      assignments.map(async (a) => {
        const user = await this.prisma.user.findUnique({ where: { id: a.userId } });
        const role = await this.prisma.role.findUnique({ where: { id: a.roleId } });
        const industry = await this.prisma.industry.findUnique({ where: { id: a.industryId } });

        return {
          id: a.id,
          user,
          role,
          industry,
          createdAt: a.createdAt,
          updatedAt: a.updatedAt,
          expiresAt: a.expiresAt,
        };
      }),
    );
  }



  async getAssignmentsByUser(user_id: string) {
    const now = new Date();

    const assignments = await this.prisma.userRole.findMany({
      where: { userId: user_id, expiresAt: { gt: now } },
    });

    return Promise.all(
      assignments.map(async (a) => {
        const user = await this.prisma.user.findUnique({ where: { id: a.userId } });
        const role = await this.prisma.role.findUnique({ where: { id: a.roleId } });
        const industry = await this.prisma.industry.findUnique({ where: { id: a.industryId } });

        return {
          id: a.id,
          user,
          role,
          industry,
          createdAt: a.createdAt,
          updatedAt: a.updatedAt,
          expiresAt: a.expiresAt,
        };
      }),
    );
  }
}
