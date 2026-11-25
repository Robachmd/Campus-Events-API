import {ConflictException, Injectable, UnauthorizedException,  } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { UsersService } from '../users/users.service.js';
import type { User, SafeUser } from '../users/users.types.js';
import type { RegisterDto } from './dto/register.dto.js';
import type { LoginDto } from './dto/login.dto.js';
    interface AccessPayload {
        sub: number;
        email: string;
        roles: string[];
    }
    @Injectable()
    export class AuthService {
        constructor(
        private readonly users: UsersService,
        private readonly jwt: JwtService,
        private readonly config: ConfigService,
        ) {}
        private safeUser(user: User): SafeUser {
        return {
        id: user.id,
        email: user.email,
        roles: user.roles,
        };
        }
        async register(dto: RegisterDto): Promise<SafeUser> {
        const email = dto.email.trim().toLowerCase();
        const existing = await this.users.findByEmail(email);
        if (existing) {
        throw new ConflictException('Email already registered');
        }
        const passwordHash = await argon2.hash(dto.password);
        const user = await this.users.create({
        email,
        passwordHash,
        roles: ['student'],
        refreshHash: null,
        });
        return this.safeUser(user);
        }
        async login(dto: LoginDto) {
        const email = dto.email.trim().toLowerCase();
        const user = await this.users.findByEmail(email);
        const valid = user
        ? await argon2.verify(user.passwordHash, dto.password)
        : false;
        if (!user || !valid) {
        throw new UnauthorizedException('Invalid credentials');
        }
        return this.issueTokens(user);
        }

        private async issueTokens(user: User) {
        const payload: AccessPayload = {
        sub: user.id,
        email: user.email,
        roles: user.roles,
        };
        const [accessToken, refreshToken] = await Promise.all([
        this.jwt.signAsync(payload, {
        secret: this.config.getOrThrow<string>('JWT_ACCESS_SECRET'),
        algorithm: 'HS256',
        expiresIn: '15m',
        issuer: 'campus-events-api',
        }),
        this.jwt.signAsync(
        { sub: user.id },
        {
        secret: this.config.getOrThrow<string>('JWT_REFRESH_SECRET'),
        algorithm: 'HS256',
        expiresIn: '7d',
        issuer: 'campus-events-api',
        },
        ),
        ]);
        const refreshHash = await argon2.hash(refreshToken);
        await this.users.setRefreshHash(user.id, refreshHash);
        return { accessToken, refreshToken };
        }
        async refresh(refreshToken: string) {
        let payload: { sub: number };
        try {
        payload = await this.jwt.verifyAsync(refreshToken, {
        secret: this.config.getOrThrow<string>('JWT_REFRESH_SECRET'),
        algorithms: ['HS256'],
        issuer: 'campus-events-api',
        });
        } catch {
        throw new UnauthorizedException('Invalid refresh token');
        }
        const user = await this.users.findById(payload.sub);
        if (!user?.refreshHash) {
        throw new UnauthorizedException('Invalid refresh token');
        }
        const matches = await argon2.verify(user.refreshHash, refreshToken);
        if (!matches) {
        throw new UnauthorizedException('Invalid refresh token');
        }
        return this.issueTokens(user);
        }
        async logout(userId: number) {
        await this.users.setRefreshHash(userId, null);
        return { message: 'Logged out' };
        }
        async getMe(userId: number) {
            const user = await this.users.findById(userId);
            if (!user) throw new UnauthorizedException('User not found');
            return this.safeUser(user);
            }
        }