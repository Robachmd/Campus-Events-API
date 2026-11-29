import { Injectable } from '@nestjs/common';
import { SESSIONS, EVENTS } from './events.seed.js';
import { Event, Session } from './events.types.js';

export const EVENTS_REPOSITORY = Symbol('EVENTS_REPOSITORY');

export interface EventsRepository {
    all(): Event[];
    byId(id: string): Event | undefined;
    save(event: Event): Event;
    sessionByEventId(eventId: string): Session[];
    sessionById(sessionId: string): Session | undefined;
    saveSession(session: Session): Session;
}

@Injectable()
export class InMemoryEventsRepository implements EventsRepository {
    private readonly events = new Map<string, Event>(
        EVENTS.map((event) => [event.id, event] as const),
    );

    private readonly sessions = new Map<string, Session>(
        SESSIONS.map((session) => [session.id, session] as const),
    );

    all(): Event[] {
        return [...this.events.values()];
    }

    byId(id: string): Event | undefined {
        return this.events.get(id);
    }

    save(event: Event): Event {
        this.events.set(event.id, event);
        return event;
    }

    sessionByEventId(eventId: string): Session[] {
        return [...this.sessions.values()].filter(
            (session) => session.eventId === eventId,
        );
    }

    sessionById(sessionId: string): Session | undefined {
        return this.sessions.get(sessionId);
    }

    saveSession(session: Session): Session {
        this.sessions.set(session.id, session);
        return session;
    }
}