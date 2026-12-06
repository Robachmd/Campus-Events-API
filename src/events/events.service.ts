import {
    Inject,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { EVENTS_REPOSITORY } from './events.repository.js';
import type { EventsRepository } from './events.repository.js';
import { FindEventsQueryDto } from './dto/find-events-query.dto.js';
import { CreateEventsDto } from './dto/create-event.dto.js';
import { Page, Event, Session } from './events.types.js';
import type { AuthenticatedUser } from './event.policy.js';
import { NotificationsService } from '../notifications/notifications.service.js';

@Injectable()
export class EventsService {
    constructor(
        private readonly notificationsService: NotificationsService,
        private readonly logger: PinoLogger,
        private readonly eventEmitter: EventEmitter2,
        @Inject(EVENTS_REPOSITORY)
        private readonly repo: EventsRepository,
    ) {
        this.logger.setContext(EventsService.name);
    }

    findAll(query: FindEventsQueryDto): Page<Event> {
        const {
            category,
            location,
            isPublished,
            page = 1,
            limit = 5,
            sortBy = 'eventDate',
            order = 'asc',
        } = query;

        let events = this.repo.all();

        if (category) {
            events = events.filter(
                (event) =>
                    event.category.toLowerCase() === category.toLowerCase(),
            );
        }

        if (location) {
            events = events.filter(
                (event) =>
                    event.location.toLowerCase() === location.toLowerCase(),
            );
        }

        if (isPublished !== undefined) {
            events = events.filter(
                (event) => event.isPublished === isPublished,
            );
        }

        const sortedEvents = [...events].sort((a, b) => {
            const comparison = String(a[sortBy]).localeCompare(
                String(b[sortBy]),
            );

            return order === 'asc' ? comparison : -comparison;
        });

        const total = sortedEvents.length;
        const offset = (page - 1) * limit;
        const items = sortedEvents.slice(offset, offset + limit);

        this.logger.info(
            {
                category,
                location,
                isPublished,
                sortBy,
                order,
                page,
                limit,
                resultCount: items.length,
                total,
            },
            'Campus events fetched',
        );

        return {
            items,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }

    findUpcoming(): Event[] {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const upcomingEvents = this.repo.all().filter(
            (event) => new Date(event.eventDate) >= today,
        );

        this.logger.info(
            { resultCount: upcomingEvents.length },
            'Upcoming campus events fetched',
        );

        return upcomingEvents;
    }

    findByArea(area: string): Event[] {
        const events = this.repo.all().filter(
            (event) => event.location.toLowerCase() === area.toLowerCase(),
        );

        this.logger.info(
            { area, resultCount: events.length },
            'Campus events filtered by area',
        );

        return events;
    }

    findOne(id: string): Event {
        const event = this.repo.byId(id);

        if (!event) {
            this.logger.warn({ eventId: id }, 'Campus event not found');
            throw new NotFoundException('event not found');
        }

        this.logger.info({ eventId: id }, 'Campus event fetched');
        return event;
    }

    findSessionsByEvent(eventId: string): Session[] {
        const event = this.repo.byId(eventId);

        if (!event) {
            this.logger.warn(
                { eventId },
                'Sessions not found for event',
            );
            throw new NotFoundException('event not found');
        }

        const sessions = this.repo.sessionByEventId(eventId);

        this.logger.info(
            { eventId, resultCount: sessions.length },
            'Event sessions fetched',
        );

        return sessions;
    }

    findSession(eventId: string, sessionId: string): Session {
        const event = this.repo.byId(eventId);

        if (!event) {
            this.logger.warn({ eventId }, 'Event not found for session');
            throw new NotFoundException('event not found');
        }

        const session = this.repo.sessionById(sessionId);

        if (!session || session.eventId !== eventId) {
            this.logger.warn(
                { eventId, sessionId },
                'Event session not found',
            );
            throw new NotFoundException('session not found');
        }

        this.logger.info(
            { eventId, sessionId },
            'Event session fetched',
        );

        return session;
    }

    create(dto: CreateEventsDto, user: AuthenticatedUser): Event {
        const event: Event = {
            id: `evt-${Date.now()}`,
            ...dto,
            organizerId: user.id,
        };

        const savedEvent = this.repo.save(event);

        this.eventEmitter.emit('campus.event.created', savedEvent);

        this.logger.info(
            { eventId: savedEvent.id },
            'Campus event created',
        );

        return savedEvent;
    }
    }