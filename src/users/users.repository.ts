import {CreateUser,User} from './users.types.js'

export const USERS_REPOSITORY= 'USERS_REPOSITORY';
export interface UsersRepository{
    findByEmail(email:string):Promise<User|undefined>;
    findById(id:number):Promise<User|undefined>;
    create(data:CreateUser):Promise<User>;
    setRefreshHash(id:number,hash:string|null):Promise<void>
}