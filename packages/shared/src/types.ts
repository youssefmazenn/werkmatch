export type UserRole = 'student' | 'admin';

export interface UserProfile {
    id: string;
    email: string;
    role: UserRole;
    university?: string;
    semester?: number;
}
