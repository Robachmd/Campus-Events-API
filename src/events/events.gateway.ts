import {
    ConnectedSocket,
    MessageBody,
    OnGatewayConnection,
    OnGatewayDisconnect,
    SubscribeMessage,
    WebSocketGateway,
    WebSocketServer,
    WsException,
} from '@nestjs/websockets';
import { UsePipes, ValidationPipe } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { OnEvent } from '@nestjs/event-emitter';
import type { Server, Socket } from 'socket.io';
import type { Role } from '../common/types/role.type.js';
import { EventPolicy } from './event.policy.js';
import type { AuthenticatedUser } from './event.policy.js';
import { EventsService } from './events.service.js';
import type { Event } from './events.types.js';
import { WatchEventDto } from './dto/watch-event.dto.js';
interface SocketUser extends AuthenticatedUser {
    email: string;
}

interface AccessTokenPayload {
    sub: number;
    email: string;
    roles: Role[];
}

interface AuthenticatedSocket extends Socket {
    data: {
        user?: SocketUser;
    };
    }

    @WebSocketGateway({
    namespace: '/events',
    cors: {
        origin: process.env.WEB_ORIGIN?.split(',') ?? true,
        credentials: true,
    },
})
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer()
    server: Server;

    constructor(
        private readonly jwt: JwtService,
        private readonly config: ConfigService,
        private readonly eventsService: EventsService,
    ) {}

    async handleConnection(client: AuthenticatedSocket): Promise<void> {
        try {
        const token = client.handshake.auth?.token;

        if (typeof token !== 'string' || !token) {
            throw new Error('Missing access token');
        }

        const payload = await this.jwt.verifyAsync<AccessTokenPayload>(token, {
            secret: this.config.getOrThrow<string>('JWT_ACCESS_SECRET'),
            algorithms: ['HS256'],
            issuer: 'campus-events-api',
        });

        if (
            !Number.isInteger(payload.sub) ||
            typeof payload.email !== 'string' ||
            !Array.isArray(payload.roles)
        ) {
            throw new Error('Invalid access token payload');
        }

        const user: SocketUser = {
            id: payload.sub,
            email: payload.email,
            roles: payload.roles,
        };

        client.data.user = user;

        await client.join(`user:${user.id}`);

        for (const role of user.roles) {
            await client.join(`role:${role}`);
        }

        await client.join('events:public');
        } catch {
        client.disconnect(true);
        }
    }

    handleDisconnect(client: AuthenticatedSocket): void {
    }

    @SubscribeMessage('event:watch')
    watchEvent(
        @MessageBody() body: WatchEventDto,
        @ConnectedSocket() client: AuthenticatedSocket,
    ) {
        const user = client.data.user;

        if (!user) {
        throw new WsException('Unauthorized');
        }

        try {
        const event = this.eventsService.findOne(body.eventId);
        EventPolicy.canWatchEvent(user, event);

        client.join(`event:${event.id}`);

        return {
            success: true,
            eventId: event.id,
            message: 'You are now watching this event',
        };
        } catch {
        throw new WsException('You cannot watch this event');
        }
    }

    @OnEvent('campus.event.created')
    handleEventCreated(event: Event): void {
        if (event.isPublished) {
        this.server.to('events:public').emit('event:created', event);
        }

        this.server.to(`user:${event.organizerId}`).emit('event:created', event);
        this.server.to('role:admin').emit('event:created', event);
    }
    }
