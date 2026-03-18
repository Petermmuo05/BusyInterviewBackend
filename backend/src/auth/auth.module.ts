import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { PassportModule } from '@nestjs/passport'
import { AuthController } from './auth.controller'
import { AuthService } from './auth.service'
import { StaffService } from './staff.service'
import { JwtStrategy } from './jwt.strategy'
import { SessionService } from './session.service'

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'dev_secret_change_me',
      signOptions: { expiresIn: '8h' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, StaffService, JwtStrategy, SessionService],
  exports: [StaffService, SessionService, JwtModule],
})
export class AuthModule {}
