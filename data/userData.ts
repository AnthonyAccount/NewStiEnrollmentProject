import { User, UserRole } from '../types';

// This data is now only used for the initial database seeding.
// After first run, user data is managed in Firebase.
export const initialUserDataForSeed: Omit<User, 'id'>[] = [
    {
        email: 'superadmin@sti.edu',
        password: 'password123',
        role: UserRole.SuperAdmin,
        isActive: true,
    },
    {
        email: 'programhead@sti.edu',
        password: 'password123',
        role: UserRole.ProgramHead,
        isActive: true,
    },
    {
        email: 'assistant@sti.edu',
        password: 'password123',
        role: UserRole.AdminAssistant,
        isActive: false,
    }
];

export const initialUserData: User[] = []; // Keep this for type-safety in other files if needed, but it's not used at runtime.
