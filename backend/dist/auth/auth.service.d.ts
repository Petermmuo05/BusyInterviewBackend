import { JwtService } from '@nestjs/jwt';
import { StaffService } from './staff.service';
import { StaffUser } from '../common/interfaces/staff-user.interface';
export declare class AuthService {
    private staffService;
    private jwtService;
    constructor(staffService: StaffService, jwtService: JwtService);
    validateUser(email: string, password: string): Promise<StaffUser>;
    login(email: string, password: string): Promise<{
        accessToken: string;
        user: {
            email: string;
            role: "staff" | "admin" | "superadmin";
            name: string | undefined;
        };
    }>;
}
