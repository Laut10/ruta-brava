import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class ToursService {
  constructor(private prisma: PrismaService) {}

  async create(data: { title: string; description: string; price: number }) {
    return this.prisma.tour.create({ data })
  }

  async findAll() {
    return this.prisma.tour.findMany({ include: { tourDates: true } })
  }

  async findOne(id: number) {
    return this.prisma.tour.findUnique({
      where: { id },
      include: { tourDates: true },
    })
  }

  async addDate(tourId: number, data: { date: string; seats: number }) {
    return this.prisma.tourDate.create({
      data: { tourId, ...data },
    })
  }
}