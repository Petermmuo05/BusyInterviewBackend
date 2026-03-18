export interface StaffUser {
    email: string;
    password: string;
    role: 'staff' | 'admin' | 'superadmin';
    name?: string;
}
