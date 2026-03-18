import { Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import crypto from 'crypto'
import { StaffService } from './staff.service'
import { StaffUser } from '../common/interfaces/staff-user.interface'

@Injectable()
export class AuthService {
  constructor(private staffService: StaffService, private jwtService: JwtService) {}

  async validateUser(email: string, password: string): Promise<StaffUser> {
    const user = await this.staffService.findByEmail(email)
    if (!user || user.password !== password) {
      throw new UnauthorizedException('Invalid credentials')
    }
    return user
  }

  async login(email: string, password: string) {
    const user = await this.validateUser(email, password)
    const payload = {
      sub: user.email,
      email: user.email,
      role: user.role,
      name: user.name || undefined,
      jti: crypto.randomUUID(),
    }

    return {
      accessToken: await this.jwtService.signAsync(payload),
      user: {
        email: user.email,
        role: user.role,
        name: user.name || undefined,
      },
    }
  }
}
