import { Controller, Get, Post, Body, Param } from '@nestjs/common'
import { ToursService } from './tours.service'
import { CreateTourDto } from './dto/create-tour.dto'
import { CreateTourDateDto } from './dto/create-tour-date.dto'

@Controller('tours')
export class ToursController {
  constructor(private readonly toursService: ToursService) {}

  @Post()
  create(@Body() body: CreateTourDto) {
    return this.toursService.create(body)
  }

  @Get()
  findAll() {
    return this.toursService.findAll()
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.toursService.findOne(Number(id))
  }

  @Post(':id/dates')
  addDate(@Param('id') id: string, @Body() body: CreateTourDateDto) {
    return this.toursService.addDate(Number(id), body)
  }
}