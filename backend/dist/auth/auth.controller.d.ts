import type { Request } from 'express';
import { AuthService } from './auth.service';
import { SessionService } from './session.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private authService;
    private sessions;
    constructor(authService: AuthService, sessions: SessionService);
    login(dto: LoginDto): Promise<{
        accessToken: string;
        user: {
            email: string;
            role: "staff" | "admin" | "superadmin";
            name: string | undefined;
        };
    }>;
    logout(req: Request): Promise<{
        message: string;
    }>;
}
