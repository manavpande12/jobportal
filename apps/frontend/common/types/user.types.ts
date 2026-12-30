export type UserResponse = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    profilePictureUrl?: string | null;
    role: string;
    createdAt: string;
    updatedAt: string;
}