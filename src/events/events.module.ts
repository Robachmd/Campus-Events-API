import { Module } from '@nestjs/common';

import { EventsController } from './events.controller.js';
import { EventsService } from './events.service.js';

import { EVENTS_REPOSITORY, InMemoryEventsRepository} from './events.repository.js';

@Module({
  controllers: [EventsController],
  providers: [
    EventsService,
    {
      provide: EVENTS_REPOSITORY,
      useClass: InMemoryEventsRepository,
    },
  ],
})
export class EventsModule {}
