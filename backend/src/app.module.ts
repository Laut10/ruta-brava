import { Module } from '@nestjs/common'
import { PrismaModule } from './prisma/prisma.module'
import { UsersModule } from './users/users.module'
import { ToursModule } from './tours/tours.module'
import { BookingsModule } from './bookings/bookings.module'
import { AuthModule } from './auth/auth.module'

@Module({
  imports: [PrismaModule, UsersModule, ToursModule, BookingsModule, AuthModule],
})
export class AppModule {}