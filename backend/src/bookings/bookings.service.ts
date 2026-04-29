import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(data: { userId: number; tourDateId: number; seats: number }) {
    return this.prisma.booking.create({
      data,
      include: { user: true, tourDate: true },
    })
  }

  async findAll() {
    return this.prisma.booking.findMany({
      include: { user: true, tourDate: true },
    })
  }

  async findOne(id: number) {
    return this.prisma.booking.findUnique({
      where: { id },
      include: { user: true, tourDate: true },
    })
  }

  async cancel(id: number) {
    return this.prisma.booking.update({
      where: { id },
      data: { status: 'CANCELLED' },
    })
  }
}