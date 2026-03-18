import { StaffUser } from '../common/interfaces/staff-user.interface';
export declare class StaffService {
    private cache;
    private dataPath;
    getStaff(): Promise<StaffUser[]>;
    findByEmail(email: string): Promise<StaffUser | undefined>;
}
