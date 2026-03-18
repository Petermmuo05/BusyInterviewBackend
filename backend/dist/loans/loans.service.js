"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoansService = void 0;
const common_1 = require("@nestjs/common");
const promises_1 = require("fs/promises");
const path_1 = __importDefault(require("path"));
let LoansService = class LoansService {
    cache = null;
    dataPath = path_1.default.join(process.cwd(), 'data', 'loans.json');
    async loadLoans() {
        if (this.cache) {
            return this.cache;
        }
        const raw = await (0, promises_1.readFile)(this.dataPath, 'utf-8');
        const parsed = JSON.parse(raw);
        const list = Array.isArray(parsed)
            ? parsed
            : Array.isArray(parsed?.loans)
                ? parsed.loans
                : Array.isArray(parsed?.data)
                    ? parsed.data
                    : [];
        this.cache = list.map((entry) => ({
            id: entry.id?.toString() || entry.loanId?.toString() || entry._id?.toString(),
            userEmail: (entry.userEmail || entry.email || '').toString().toLowerCase(),
            status: entry.status,
            maturityDate: entry.maturityDate || entry.maturity_date || entry.maturity,
            totalLoan: entry.totalLoan ?? entry.total_loan ?? entry.amount,
            ...entry,
        }));
        return this.cache ?? [];
    }
    async getAll(status) {
        const loans = await this.loadLoans();
        if (status) {
            return loans.filter((loan) => loan.status === status);
        }
        return loans;
    }
    async getByUserEmail(email) {
        const loans = await this.loadLoans();
        return loans.filter((loan) => loan.userEmail === email.toLowerCase());
    }
    async getExpired(now = new Date()) {
        const loans = await this.loadLoans();
        return loans.filter((loan) => {
            const date = new Date(loan.maturityDate);
            return !Number.isNaN(date.valueOf()) && date < now;
        });
    }
    async deleteLoan(loanId) {
        const loans = await this.loadLoans();
        const index = loans.findIndex((loan) => loan.id === loanId);
        if (index === -1) {
            throw new common_1.NotFoundException('Loan not found');
        }
        const [removed] = loans.splice(index, 1);
        await (0, promises_1.writeFile)(this.dataPath, JSON.stringify(loans, null, 2));
        return removed;
    }
};
exports.LoansService = LoansService;
exports.LoansService = LoansService = __decorate([
    (0, common_1.Injectable)()
], LoansService);
//# sourceMappingURL=loans.service.js.map