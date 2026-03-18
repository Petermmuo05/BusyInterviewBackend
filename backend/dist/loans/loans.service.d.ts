import { LoanRecord } from '../common/interfaces/loan.interface';
export declare class LoansService {
    private cache;
    private dataPath;
    private loadLoans;
    getAll(status?: string): Promise<LoanRecord[]>;
    getByUserEmail(email: string): Promise<LoanRecord[]>;
    getExpired(now?: Date): Promise<LoanRecord[]>;
    deleteLoan(loanId: string): Promise<LoanRecord>;
}
