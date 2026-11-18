
import Link from 'next/link';
import { getEventSessions } from '@/lib/api';
import { Suspense } from 'react';

async function GetSession({ params }) {
    const { id } = await params;
    let sessions = [];

    try {
        sessions = await getEventSessions(id);
    } catch (error) {
        return (
            <p className="text-red-800 p-8">
                {error.message}
            </p>
        );
    }

    if (!sessions || sessions.length === 0) {
        return (
            <p className="p-8 text-gray-500">
                No sessions found.
            </p>
        );
    }

    return (
        <div className="py-2">
            <h1 className="bg-blue-700 size-fit p-2 px-4 mx-10 rounded-2xl text-white font-bold">
                Event {id} Sessions ({sessions.length})
            </h1>

            <div className="flex flex-row gap-6 p-4">
                {sessions.map((session) => (
                    <section key={session.id}
                        className="bg-white rounded-2xl shadow-md size-fit text-blue-600 gap-3 p-2 flex flex-col "
                    >
                        <h2 className="font-extrabold text-xl">
                            {session.title}
                        </h2>
                        <p className="text-gray-700">
                            {session.description}
                        </p>
                        <p>Session ID: {session.id}</p>
                        <p>Event ID: {session.eventId}</p>
                        <p>Starts At: {session.startsAt}</p>
                        <p>Ends At: {session.endsAt}</p>
                        <div className="flex justify-center mt-2">
                            <Link className="bg-blue-700 px-4 py-2 shadow-lg rounded-2xl text-white" href={`/events/${id}/sessions/${session.id}`}>
                                View Detail Session
                            </Link>
                        </div>
                    </section>
                ))}

                
            </div>
        </div>
    );
}

export default function ViewSession({ params }) {
    return (
        <main className="bg-gray-200 min-h-screen flex flex-col items-center">
            <Suspense fallback={<p className="p-8">Loading sessions...</p>}>
                <GetSession params={params} />
            </Suspense>
            <div className="flex justify-center mt-4">
                    <Link className="shadow-lg text-center size-fit bg-red-500 px-4 py-2 rounded-2xl text-white" href='/events'>
                        Back to Events
                    </Link>
                </div>
        </main>
    );
}
