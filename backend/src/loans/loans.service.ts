import { Injectable, NotFoundException } from '@nestjs/common'
import { readFile, writeFile } from 'fs/promises'
import path from 'path'
import { LoanRecord } from '../common/interfaces/loan.interface'

@Injectable()
export class LoansService {
  private cache: LoanRecord[] | null = null
  private dataPath = path.join(process.cwd(), 'data', 'loans.json')

  private async loadLoans(): Promise<LoanRecord[]> {
    if (this.cache) {
      return this.cache
    }

    const raw = await readFile(this.dataPath, 'utf-8')
    const parsed = JSON.parse(raw)
    const list = Array.isArray(parsed)
      ? parsed
      : Array.isArray(parsed?.loans)
        ? parsed.loans
        : Array.isArray(parsed?.data)
          ? parsed.data
          : []

    this.cache = list.map((entry: any) => ({
      id: entry.id?.toString() || entry.loanId?.toString() || entry._id?.toString(),
      userEmail: (entry.userEmail || entry.email || '').toString().toLowerCase(),
      status: entry.status,
      maturityDate: entry.maturityDate || entry.maturity_date || entry.maturity,
      totalLoan: entry.totalLoan ?? entry.total_loan ?? entry.amount,
      ...entry,
    }))

    return this.cache ?? []
  }

  async getAll(status?: string) {
    const loans = await this.loadLoans()
    if (status) {
      return loans.filter((loan) => loan.status === status)
    }
    return loans
  }

  async getByUserEmail(email: string) {
    const loans = await this.loadLoans()
    return loans.filter((loan) => loan.userEmail === email.toLowerCase())
  }

  async getExpired(now = new Date()) {
    const loans = await this.loadLoans()
    return loans.filter((loan) => {
      const date = new Date(loan.maturityDate)
      return !Number.isNaN(date.valueOf()) && date < now
    })
  }

  async deleteLoan(loanId: string) {
    const loans = await this.loadLoans()
    const index = loans.findIndex((loan) => loan.id === loanId)

    if (index === -1) {
      throw new NotFoundException('Loan not found')
    }

    const [removed] = loans.splice(index, 1)
    await writeFile(this.dataPath, JSON.stringify(loans, null, 2))
    return removed
  }
}
