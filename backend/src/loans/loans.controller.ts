import { Controller, Delete, Get, Param, Query, Req } from '@nestjs/common'
import type { Request } from 'express'
import { Roles } from '../common/decorators/roles.decorator'
import { LoansService } from './loans.service'

@Controller()
export class LoansController {
  constructor(private loansService: LoansService) {}

  @Get('loans')
  async getLoans(@Query('status') status: string | undefined, @Req() req: Request) {
    const user = (req as any).user as { role?: string }
    const loans = await this.loansService.getAll(status)

    if (user?.role === 'admin' || user?.role === 'superadmin') {
      return { loans }
    }

    const sanitized = loans.map(({ totalLoan, ...rest }) => rest)
    return { loans: sanitized }
  }

  @Get('loans/expired')
  async getExpired() {
    const loans = await this.loansService.getExpired()
    return { loans }
  }

  @Get('loans/:userEmail/get')
  async getByUser(@Param('userEmail') userEmail: string) {
    const loans = await this.loansService.getByUserEmail(userEmail)
    return { loans }
  }

  @Roles('superadmin')
  @Delete('loan/:loanId/delete')
  async deleteLoan(@Param('loanId') loanId: string) {
    const removed = await this.loansService.deleteLoan(loanId)
    return { deleted: removed }
  }
}
