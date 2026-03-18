import { Injectable } from '@nestjs/common'

@Injectable()
export class SessionService {
  private revoked = new Set<string>()

  revoke(jti: string) {
    this.revoked.add(jti)
  }

  isRevoked(jti: string) {
    return this.revoked.has(jti)
  }
}
