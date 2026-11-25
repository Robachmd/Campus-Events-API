import { Injectable,Inject } from '@nestjs/common';
import { USERS_REPOSITORY } from './users.repository.js';
import type {  UsersRepository } from './users.repository.js';
import { CreateUser } from './users.types.js';

@Injectable()
export class UsersService {
    constructor(
        @Inject(USERS_REPOSITORY)
        private readonly repository:UsersRepository,
    ){}
    findByEmail(email:string){
        return this.repository.findByEmail(email);
    }
    findById(id:number){
        return this.repository.findById(id);
    }
    create(data:CreateUser){
        return this.repository.create(data)
    }
    setRefreshHash(id:number,hash:string|null){
        return this.repository.setRefreshHash(id,hash)
    }
}
