import { Injectable } from '@nestjs/common'
import { readFile } from 'fs/promises'
import path from 'path'
import { StaffUser } from '../common/interfaces/staff-user.interface'

@Injectable()
export class StaffService {
  private cache: StaffUser[] | null = null
  private dataPath = path.join(process.cwd(), 'data', 'staff.json')

  async getStaff(): Promise<StaffUser[]> {
    if (this.cache) {
      return this.cache
    }

    const raw = await readFile(this.dataPath, 'utf-8')
    const parsed = JSON.parse(raw)
    const list = Array.isArray(parsed)
      ? parsed
      : Array.isArray(parsed?.staff)
        ? parsed.staff
        : Array.isArray(parsed?.data)
          ? parsed.data
          : []

    this.cache = list
      .map((entry: any) => {
        const email = (entry.email || entry.userEmail || '').toString().toLowerCase()
        const password = (entry.password || entry.pass || '').toString()
        const role = (entry.role || entry.userRole || 'staff').toString().toLowerCase()
        return {
          email,
          password,
          role: role as StaffUser['role'],
          name: entry.name || entry.fullName || undefined,
        }
      })
      .filter((entry) => entry.email && entry.password)

    return this.cache ?? []
  }

  async findByEmail(email: string): Promise<StaffUser | undefined> {
    const staff = await this.getStaff()
    return staff.find((entry) => entry.email === email.toLowerCase())
  }
}
