export interface LoanRecord {
    id: string;
    userEmail: string;
    status: 'pending' | 'active' | string;
    maturityDate: string;
    totalLoan?: number;
    [key: string]: unknown;
}
