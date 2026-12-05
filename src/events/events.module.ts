
import { Module } from '@nestjs/common';
import { EventsController } from './events.controller.js';
import { EventsService } from './events.service.js';
import { ApiKeyGuard } from '../common/guards/api-key.guard.js';
import { EVENTS_REPOSITORY, InMemoryEventsRepository } from './events.repository.js';
import { EventOwnershipGuard } from './event-ownership.guard.js';

@Module({
  controllers: [EventsController],
  providers: [
    EventsService,
    { provide: EVENTS_REPOSITORY, useClass: InMemoryEventsRepository },
    ApiKeyGuard,
    EventOwnershipGuard,
  ],
  exports: [EVENTS_REPOSITORY, EventOwnershipGuard],
})
export class EventsModule {}
