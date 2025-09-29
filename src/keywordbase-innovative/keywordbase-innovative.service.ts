import { Injectable } from '@nestjs/common';
import { PrismaService } from '../lib/prisma/prisma.service';
import { CreateKeywordBaseInnovativeDto } from './dto/create-keywordbase-innovative.dto';
import { UpdateKeywordBaseInnovativeDto } from './dto/update-keywordbase-innovative.dto';

@Injectable()
export class KeywordBaseInnovativeService {
  constructor(private prisma: PrismaService) { }

  async create(data: CreateKeywordBaseInnovativeDto) {

    const existing = await this.prisma.keywordBaseInnovative.findFirst({
      where: { strategyId: data.strategy_id },
    });

    if (existing) {
      await this.prisma.keywordBaseInnovative.delete({
        where: { id: existing.id },
      });
    }

    // Transform the data to match Prisma schema
    const createData = {
      strategyId: data.strategy_id,
      keyResult: data.key_result,
      firstInnovative: data.first_innovative,
      secondInnovative: data.second_innovative,
    };

    return this.prisma.keywordBaseInnovative.create({ data: createData });
  }


  findAll() {
    return this.prisma.keywordBaseInnovative.findMany();
  }

  findOne(id: number) {
    return this.prisma.keywordBaseInnovative.findUnique({
      where: { id },
    });
  }


  update(id: number, data: UpdateKeywordBaseInnovativeDto) {
    return this.prisma.keywordBaseInnovative.update({
      where: { id },
      data,
    });
  }

  remove(id: number) {
    return this.prisma.keywordBaseInnovative.delete({ where: { id } });
  }
}
