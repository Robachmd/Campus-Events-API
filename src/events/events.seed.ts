import { Event, Session } from './events.types.js';

export const EVENTS: Event[] = [
    {
        id: 'evt-101',
        title: 'Technology Workshop',
        description: 'Learn modern software development.',
        location: 'Main Campus',
        eventDate: '2026-12-04T02:03:00.000Z',
        category: 'technology',
        isPublished: true,
    },
    {
        id: 'evt-102',
        title: 'Business Conference',
        description: 'Explore business and entrepreneurship.',
        location: 'Business Block',
        eventDate: '2026-12-10T12:12:40.000Z',
        category: 'business',
        isPublished: true,
    },
    {
        id: 'evt-103',
        title: 'Engineering Exhibition',
        description: 'Explore student engineering projects.',
        location: 'Engineering Block',
        eventDate: '2026-12-15T2:20:05.000Z',
        category: 'engineering',
        isPublished: true,
    },
    {
        id: 'evt-104',
        title: 'Career Development Seminar',
        description: 'Learn how to prepare for your career.',
        location: 'Main Campus',
        eventDate: '2026-12-20T12:50:50.000Z',
        category: 'career',
        isPublished: false,
    },
    {
        id: 'evt-105',
        title: 'AI Training',
        description: 'Introduction to artificial intelligence.',
        location: 'Technology Block',
        eventDate: '2026-12-25T05:35:00.000Z',
        category: 'technology',
        isPublished: true,
    },
    ];

export const SESSIONS: Session[] = [
    {
        id: 'ses-201',
        eventId: 'evt-101',
        title: 'Introduction to NestJS',
        startsAt: '09:00',
        endsAt: '10:00',
        room: 'Room 201',
    },
    {
        id: 'ses-202',
        eventId: 'evt-101',
        title: 'Building REST APIs',
        startsAt: '10:30',
        endsAt: '12:00',
        room: 'Room 202',
    },
    {
        id: 'ses-203',
        eventId: 'evt-102',
        title: 'Starting a Business',
        startsAt: '09:00',
        endsAt: '10:30',
        room: 'Hall A',
    },
    {
        id: 'ses-204',
        eventId: 'evt-102',
        title: 'Business Planning',
        startsAt: '11:00',
        endsAt: '12:00',
        room: 'Hall B',
    },
    ];