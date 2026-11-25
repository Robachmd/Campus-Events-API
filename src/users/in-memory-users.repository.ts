import { CreateUser,User } from "./users.types.js";
import type { UsersRepository } from "./users.repository.js";

export class InMemoryUsersRepository implements UsersRepository{
    private readonly users:User[]=[];
    private nextId=1;

    async findByEmail(email: string): Promise<User | undefined> {
        return this.users.find((user)=>user.email===email)
    }
    async findById(id: number): Promise<User | undefined> {
        return this.users.find((user)=>user.id===id)
    }
    async create(data: CreateUser): Promise<User> {
        const user:User= {id:this.nextId++,...data};
        this.users.push(user);
        return user;
    }
    async setRefreshHash(id: number, hash: string | null): Promise<void> {
        const user= this.users.find((item)=>item.id===id)
        if (user) user.refreshHash=hash
    }
}