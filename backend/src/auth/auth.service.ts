import { Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { PrismaService } from '../prisma/prisma.service'
import * as bcrypt from 'bcrypt'

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } })
    if (!user) throw new UnauthorizedException('Credenciales inválidas')

    const valid = await bcrypt.compare(password, user.password)
    if (!valid) throw new UnauthorizedException('Credenciales inválidas')

    const token = this.jwtService.sign({ sub: user.id, email: user.email })
    return { access_token: token }
  }

  async register(name: string, email: string, password: string) {
    const hashed = await bcrypt.hash(password, 10)
    return this.prisma.user.create({
      data: { name, email, password: hashed },
    })
  }
}