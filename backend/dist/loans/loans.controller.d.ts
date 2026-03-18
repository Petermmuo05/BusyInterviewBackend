import type { Request } from 'express';
import { LoansService } from './loans.service';
export declare class LoansController {
    private loansService;
    constructor(loansService: LoansService);
    getLoans(status: string | undefined, req: Request): Promise<{
        loans: {
            [key: string]: unknown;
            id: string;
            userEmail: string;
            status: "pending" | "active" | string;
            maturityDate: string;
        }[];
    }>;
    getExpired(): Promise<{
        loans: import("../common/interfaces/loan.interface").LoanRecord[];
    }>;
    getByUser(userEmail: string): Promise<{
        loans: import("../common/interfaces/loan.interface").LoanRecord[];
    }>;
    deleteLoan(loanId: string): Promise<{
        deleted: import("../common/interfaces/loan.interface").LoanRecord;
    }>;
}
