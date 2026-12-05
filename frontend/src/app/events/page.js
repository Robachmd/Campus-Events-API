import { Suspense } from "react";
import Link from "next/link";
import { getEvents } from "@/lib/api";
const API_ORIGIN = process.env.API_URL
  ? new URL(process.env.API_URL).origin
  : "http://localhost:3000";

function getEventImageUrl(event) {
  const imageKey = event.thumbnailKey || event.imageKey;

  if (!imageKey) return null;

  return `${API_ORIGIN}/static/${imageKey.replace(/^\/+/, "")}`;
}

export default function EventsPage({ searchParams }) {
  return (
    <main>
      <h1>Campus Events</h1>

      <Suspense fallback={<p>Loading events...</p>}>
        <EventsContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function EventsContent({ searchParams }) {
  const params = await searchParams;

  const filters = {
    search: params.search || "",
    category: params.category || "",
    location: params.location || "",
    isPublished: params.isPublished || "",
    sortBy: params.sortBy || "eventDate",
    order: params.order || "asc",
    page: Number(params.page) || 1,
    limit: 5,
  };
  
  let result = {
    items: [],
    total: 0,
    totalPages: 1,
  };

  let error = "";

  try {
    result = await getEvents(filters);
  } catch (err) {
    error = err.message;
  }

  const events = result.items || [];

  function createUrl(changes = {}) {
    const query = new URLSearchParams();

    Object.entries({ ...filters, ...changes }).forEach(([key, value]) => {
      if (value !== "" && value !== undefined && value !== null) {
        query.set(key, String(value));
      }
    });

    return `/events?${query.toString()}`;
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="mb-6 text-3xl font-bold text-blue-600">
        All Campus Events
      </h1>

      <form action="/events" method="GET" className="mb-6 space-y-4">
        <div className="grid gap-4 md:grid-cols-3">
          <input
            name="search"
            placeholder="Search event title"
            defaultValue={filters.search}
            className="rounded-lg border-none bg-white p-3 text-blue-600"
          />

          <select
            name="category"
            defaultValue={filters.category}
            className="rounded-lg border bg-white p-3 text-blue-600"
          >
            <option value="">All Categories</option>
            <option value="technology">Technology</option>
            <option value="business">Business</option>
            <option value="Career">Career</option>
            <option value="sports">Sports</option>
            <option value="cultural">Cultural</option>
          </select>

          <input
            name="location"
            placeholder="Location"
            defaultValue={filters.location}
            className="rounded-lg border bg-white p-3 text-blue-600"
          />

          <select
            name="isPublished"
            defaultValue={filters.isPublished}
            className="rounded-lg border bg-white p-3 text-blue-600"
          >
            <option value="">All Events</option>
            <option value="true">Published</option>
            <option value="false">Unpublished</option>
          </select>

          <select
            name="sortBy"
            defaultValue={filters.sortBy}
            className="rounded-lg border bg-white p-3 text-blue-600"
          >
            <option value="eventDate">Event Date</option>
            <option value="title">Title</option>
          </select>

          <select
            name="order"
            defaultValue={filters.order}
            className="rounded-lg border bg-white p-3 text-blue-600"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-3 text-white"
        >
          Apply Filters
        </button>
      </form>

      {error && <p className="text-red-600">{error}</p>}

      {!error && events.length === 0 && (
        <p className="py-8 text-gray-500">No events found.</p>
      )}

      {!error && events.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => {
            const imageUrl = getEventImageUrl(event);

            return (
              <article
                key={event.id}
                className="overflow-hidden rounded-xl bg-white shadow"
              >
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={event.title}
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-48 w-full items-center justify-center bg-gray-200 text-gray-500">
                    No event image
                  </div>
                )}

                <div className="p-5">
                  <span className="rounded bg-blue-100 px-2 py-1 text-sm text-blue-700">
                    {event.category}
                  </span>

                  <h2 className="mt-4 text-xl font-semibold text-blue-600">
                    {event.title}
                  </h2>

                  <p className="mt-2 text-gray-600">
                    {event.description}
                  </p>

                  <p className="mt-3 text-sm text-gray-500">
                    Location: {event.location}
                  </p>

                  <p className="text-sm text-gray-500">
                    Date: {new Date(event.eventDate).toLocaleString()}
                  </p>

                  <p className="text-sm text-gray-500">
                    Status: {event.isPublished ? "Published" : "Unpublished"}
                  </p>

                  <Link
                    href={`/events/${event.id}`}
                    className="mt-4 inline-block font-semibold text-blue-600"
                  >
                    View Details →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="mt-8 flex items-center justify-center gap-6">
        <Link
          href={createUrl({ page: Math.max(1, filters.page - 1) })}
          aria-disabled={filters.page <= 1}
          className={`rounded px-4 py-2 text-white ${
            filters.page <= 1
              ? "pointer-events-none bg-gray-400"
              : "bg-blue-600"
          }`}
        >
          Previous
        </Link>

        <span>
          Page {result.page || filters.page} of {result.totalPages || 1}
        </span>

        <Link
          href={createUrl({
            page: Math.min(result.totalPages || 1, filters.page + 1),
          })}
          aria-disabled={filters.page >= (result.totalPages || 1)}
          className={`rounded px-4 py-2 text-white ${
            filters.page >= (result.totalPages || 1)
              ? "pointer-events-none bg-gray-400"
              : "bg-blue-600"
          }`}
        >
          Next
        </Link>
      </div>

      <p className="mt-4 text-center text-sm text-gray-500">
        Total events: {result.total || 0}
      </p>
    </main>
  );
}
