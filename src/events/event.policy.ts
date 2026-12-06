import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { Event } from './events.types.js';
import { Role } from '../common/types/role.type.js';

export interface AuthenticatedUser {
    id: number;
    roles: Role[];
}

export class EventPolicy {
    static canUpdateEvent(user: AuthenticatedUser, event: Event): void {
        if (user.roles.includes('admin')) return;

        if (user.roles.includes('organizer')) {
            if (event.organizerId === user.id) return;
            throw new NotFoundException('event not found');
        }

        throw new ForbiddenException('You cannot update events');
    }

    static canWatchEvent(user: AuthenticatedUser, event: Event): void {
        if (user.roles.includes('admin')) return;

        if (user.roles.includes('organizer') && event.organizerId === user.id) {
            return;
        }

        if (user.roles.includes('student') && event.isPublished) {
            return;
        }

        throw new NotFoundException('event not found');
    }
}