import { Body,  Controller, Get,HttpCode,   HttpStatus, Post, Req,} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { Public } from '../common/decorators/public.decorator.js';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
    interface AuthRequest extends Request {
        user: {
        id: number;
        email: string;
        roles: string[];
        };
    }
    @ApiTags('auth')
    @Controller('auth')
    export class AuthController {
        constructor(private readonly auth: AuthService) {}
        @Public()
        @Post('register')
        register(@Body() dto: RegisterDto) {
        return this.auth.register(dto);
        }
        @Public()
        @Post('login')
        @HttpCode(HttpStatus.OK)
        login(@Body() dto: LoginDto) {
        return this.auth.login(dto);
        }
        @Public()
        @Post('refresh')
        @HttpCode(HttpStatus.OK)
        refresh(@Body('refreshToken') token: string) {
        return this.auth.refresh(token);
        }
        @Get('me')
        @ApiBearerAuth()
        me(@Req() req: AuthRequest) {
        return this.auth.getMe(req.user.id);
        }
        @Post('logout')
        @HttpCode(HttpStatus.OK)
        @ApiBearerAuth()
        logout(@Req() req: AuthRequest) {
        return this.auth.logout(req.user.id);
        }
    }
    