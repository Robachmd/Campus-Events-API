import { Injectable, OnModuleInit } from '@nestjs/common';
import * as argon2 from 'argon2';

import type { CreateUser, User } from './users.types.js';
import type { UsersRepository } from './users.repository.js';

@Injectable()
export class InMemoryUsersRepository
    implements UsersRepository, OnModuleInit
{
    private readonly users: User[] = [];
    private nextId = 31;

    async onModuleInit(): Promise<void> {
        const mockUsers: Array<{
            id: number;
            data: CreateUser;
            password: string;
        }> = [
            {
                id: 1,
                data: {
                    email: 'admin@campus.test',
                    passwordHash: '',
                    roles: ['admin'],
                    refreshHash: null,
                },
                password: 'Admin123!',
            },
            {
                id: 10,
                data: {
                    email: 'organizer1@campus.test',
                    passwordHash: '',
                    roles: ['organizer'],
                    refreshHash: null,
                },
                password: 'Organizer123!',
            },
            {
                id: 20,
                data: {
                    email: 'organizer2@campus.test',
                    passwordHash: '',
                    roles: ['organizer'],
                    refreshHash: null,
                },
                password: 'Organizer123!',
            },
            {
                id: 30,
                data: {
                    email: 'student@campus.test',
                    passwordHash: '',
                    roles: ['student'],
                    refreshHash: null,
                },
                password: 'Student123!',
            },
        ];

        for (const mockUser of mockUsers) {
            const user: User = {
                id: mockUser.id,
                ...mockUser.data,
                passwordHash: await argon2.hash(mockUser.password),
            };

            this.users.push(user);
        }
    }

    async findByEmail(email: string): Promise<User | undefined> {
        return this.users.find((user) => user.email === email);
    }

    async findById(id: number): Promise<User | undefined> {
        return this.users.find((user) => user.id === id);
    }

    async create(data: CreateUser): Promise<User> {
        const user: User = {
            id: this.nextId++,
            ...data,
        };

        this.users.push(user);
        return user;
    }

    async setRefreshHash(id: number, hash: string | null): Promise<void> {
        const user = this.users.find((item) => item.id === id);

        if (user) {
            user.refreshHash = hash;
        }
    }
}
        