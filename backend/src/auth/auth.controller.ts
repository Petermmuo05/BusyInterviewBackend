import { Body, Controller, Post, Req } from '@nestjs/common'
import type { Request } from 'express'
import { Public } from '../common/decorators/public.decorator'
import { AuthService } from './auth.service'
import { SessionService } from './session.service'
import { LoginDto } from './dto/login.dto'

@Controller()
export class AuthController {
  constructor(private authService: AuthService, private sessions: SessionService) {}

  @Public()
  @Post('login')
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto.email, dto.password)
  }

  @Post('logout')
  async logout(@Req() req: Request) {
    const user = (req as any).user as { jti?: string }
    if (user?.jti) {
      this.sessions.revoke(user.jti)
    }

    return { message: 'Logged out' }
  }
}
