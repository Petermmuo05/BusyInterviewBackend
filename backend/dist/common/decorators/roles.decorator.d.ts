export declare const ROLES_KEY = "roles";
export type Role = 'staff' | 'admin' | 'superadmin';
export declare const Roles: (...roles: Role[]) => import("@nestjs/common").CustomDecorator<string>;
