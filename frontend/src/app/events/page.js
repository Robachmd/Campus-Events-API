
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
    <Suspense fallback={<p className="p-8 text-center text-blue-800">Loading events...</p>}>
      <EventsContent searchParams={searchParams} />
    </Suspense>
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
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-amber-600">
            Discover whats happening
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">
            All Campus Events
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Explore upcoming activities, connect with your campus community,
            and find events that interest you.
          </p>
          <div className="mt-4 h-1 w-16 rounded-full bg-amber-500" />
        </div>

        <form
          action="/events"
          method="GET"
          className="mb-8 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:p-6"
        >
          <h2 className="mb-5 text-lg font-semibold text-blue-950">
            Find an event
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <input
              name="search"
              placeholder="Search event title"
              defaultValue={filters.search}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />

            <select
              name="category"
              defaultValue={filters.category}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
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
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />

            <select
              name="isPublished"
              defaultValue={filters.isPublished}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            >
              <option value="">All Events</option>
              <option value="true">Published</option>
              <option value="false">Unpublished</option>
            </select>

            <select
              name="sortBy"
              defaultValue={filters.sortBy}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            >
              <option value="eventDate">Event Date</option>
              <option value="title">Title</option>
            </select>

            <select
              name="order"
              defaultValue={filters.order}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>

          <button
            type="submit"
            className="mt-5 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Apply Filters
          </button>
        </form>

        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {!error && events.length === 0 && (
          <div className="rounded-2xl border border-blue-100 bg-white px-6 py-16 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-blue-950">
              No events found
            </h2>
            <p className="mt-2 text-slate-500">
              Try changing your search or filter options.
            </p>
          </div>
        )}

        {!error && events.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => {
              const imageUrl = getEventImageUrl(event);

              return (
                <article
                  key={event.id}
                  className="group overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={event.title}
                      className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-48 w-full items-center justify-center bg-blue-50 text-sm font-medium text-blue-400">
                      No event image
                    </div>
                  )}

                  <div className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
                        {event.category}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          event.isPublished
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {event.isPublished ? "Published" : "Unpublished"}
                      </span>
                    </div>

                    <h2 className="mt-4 text-xl font-bold text-blue-950 transition group-hover:text-blue-700">
                      {event.title}
                    </h2>

                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                      {event.description}
                    </p>

                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      <p className="text-sm text-slate-600">
                        <span className="font-semibold text-blue-900">Location:</span>{" "}
                        {event.location}
                      </p>

                      <p className="text-sm text-slate-600">
                        <span className="font-semibold text-blue-900">Date:</span>{" "}
                        {new Date(event.eventDate).toLocaleString()}
                      </p>
                    </div>

                    <Link
                      href={`/events/${event.id}`}
                      className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-700 transition hover:text-amber-600"
                    >
                      View Details
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
          <Link
            href={createUrl({ page: Math.max(1, filters.page - 1) })}
            aria-disabled={filters.page <= 1}
            className={`rounded-lg px-5 py-2.5 font-semibold transition ${
              filters.page <= 1
                ? "pointer-events-none bg-slate-200 text-slate-400"
                : "bg-blue-700 text-white hover:bg-blue-800"
            }`}
          >
            Previous
          </Link>

          <span className="text-sm font-medium text-blue-950">
            Page {result.page || filters.page} of {result.totalPages || 1}
          </span>

          <Link
            href={createUrl({
              page: Math.min(result.totalPages || 1, filters.page + 1),
            })}
            aria-disabled={filters.page >= (result.totalPages || 1)}
            className={`rounded-lg px-5 py-2.5 font-semibold transition ${
              filters.page >= (result.totalPages || 1)
                ? "pointer-events-none bg-slate-200 text-slate-400"
                : "bg-blue-700 text-white hover:bg-blue-800"
            }`}
          >
            Next
          </Link>
        </div>

        <p className="mt-5 text-center text-sm text-slate-500">
          Total events:{" "}
          <span className="font-semibold text-blue-800">
            {result.total || 0}
          </span>
        </p>
      </div>
    </main>
  );
}
