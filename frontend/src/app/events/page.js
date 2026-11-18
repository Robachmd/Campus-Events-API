import Link from 'next/link';
import { Suspense } from 'react';
import { getEvents } from '@/lib/api';

async function EventsList({ searchParams }) {
  const { sortBy = 'eventDate', order = 'asc' } = await searchParams;

  let events = [];

  try {
    events = await getEvents({ sortBy, order });
  } catch (error) {
    return <p className="text-red-500">{error.message}</p>;
  }

  if (events.length === 0) {
    return <p>No events found.</p>;
  }

  return (
    <div>
      <form action="/events" method="GET" className="mb-6 flex gap-3">
        <select name="sortBy" defaultValue={sortBy} className="rounded-lg border text-blue-500 bg-white p-3" >
          <option value="eventDate">Event Date</option>
          <option value="title">Title</option>
        </select>

        <select name="order"defaultValue={order}className="rounded-lg text-blue-500 border bg-white p-3" >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>

        <button type="submit" className="rounded-lg bg-blue-600 px-5 py-3 text-white">
          Apply Sort
        </button>
      </form>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <Link href={`/events/${event.id}`} key={event.id} className="rounded-xl bg-white p-5 shadow transition hover:shadow-lg" >
            <h2 className="text-xl font-semibold text-blue-600">
              {event.title}
            </h2>
            <p className="mt-2 text-gray-600">{event.description}</p>
            <p className="mt-3 text-sm text-gray-500">{event.location}</p>
            <p className="text-sm text-gray-500">
              {new Date(event.eventDate).toLocaleString()}
            </p>

            <p className="mt-4 font-semibold text-blue-600">View Event</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function EventsPage({ searchParams }) {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="mb-6 text-3xl font-bold text-blue-500">
        All Campus Events
      </h1>

      <Suspense fallback={<p>Loading events...</p>}>
        <EventsList searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
