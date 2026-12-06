import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { MailModule } from '../mail/mail.module.js';
import { EventsController } from './events.controller.js';
import { EventsService } from './events.service.js';
import { EventsGateway } from './events.gateway.js';
import { ApiKeyGuard } from '../common/guards/api-key.guard.js';
import { EVENTS_REPOSITORY, InMemoryEventsRepository } from './events.repository.js';
import { EventOwnershipGuard } from './event-ownership.guard.js';
import { NotificationsService } from '../notifications/notifications.service.js';

@Module({
    imports: [AuthModule, MailModule],
    controllers: [EventsController],
    providers: [
        EventsService,
        EventsGateway,
        { provide: EVENTS_REPOSITORY, useClass: InMemoryEventsRepository },
        ApiKeyGuard,
        EventOwnershipGuard,
        NotificationsService,
    ],
    exports: [EVENTS_REPOSITORY, EventOwnershipGuard],
})
export class EventsModule {}