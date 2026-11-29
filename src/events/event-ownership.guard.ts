import { CanActivate,ExecutionContext,Injectable, NotFoundException,} from '@nestjs/common';
import { Inject } from '@nestjs/common';
import type { Request } from 'express';

import { AuthenticatedUser, EventPolicy } from './event.policy.js';
import { EVENTS_REPOSITORY } from './events.repository.js';
import type { EventsRepository } from './events.repository.js';

interface RequestWithUser extends Request {
    user: AuthenticatedUser;
}

function getParam(value: string | string[] | undefined): string | undefined {
    return Array.isArray(value) ? value[0] : value;
}

@Injectable()
export class EventOwnershipGuard implements CanActivate {
    constructor(
        @Inject(EVENTS_REPOSITORY)
        private readonly repo: EventsRepository,
    ) {}

    canActivate(context: ExecutionContext): boolean {
        const request =
            context.switchToHttp().getRequest<RequestWithUser>();

        const eventId = getParam(request.params.id);
        const sessionId = getParam(request.params.sessionId);
        const user = request.user;

        if (!eventId) {
            throw new NotFoundException('event not found');
        }

        const event = this.repo.byId(eventId);

        if (!event) {
            throw new NotFoundException('event not found');
        }

        if (sessionId) {
            const session = this.repo.sessionById(sessionId);

            if (!session || session.eventId !== eventId) {
                throw new NotFoundException('session not found');
            }
        }

        EventPolicy.canUpdateEvent(user, event);

        return true;
    }
}