import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class TeamService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.teamMember.findMany({
      where: { published: true },
      orderBy: { sortOrder: 'asc' },
    });
  }
}
