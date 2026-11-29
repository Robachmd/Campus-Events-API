export type UserRole = 'student' | 'staff' | 'organizer' | 'admin';
export interface User{
    id:number;
    email:string;
    passwordHash:string;
    roles:UserRole[];
    refreshHash:string|null;
}
export interface CreateUser{
    email:string;
    passwordHash:string;
    roles:UserRole[];
    refreshHash:string|null;
}
export interface SafeUser{
    id:number;
    email:string;
    roles:UserRole[];
}