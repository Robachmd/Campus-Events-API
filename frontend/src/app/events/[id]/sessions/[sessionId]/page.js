import { getSession } from "@/lib/api";
import { Suspense } from "react";
import Link from "next/link";
async function DetailSession({params}){
    const {id,sessionId}= await params;
    console.log(id)
    console.log(sessionId)

    let session;
    try{
        session= await getSession(id,sessionId)
    }catch(error){
        return <p className="text-red-800">{error.message}</p>
    }
    return(
        <main className="text-blue-600 flex flex-col items-center justify-center align-text-center gap-8 text-3xl bg-white shadow-md max-w-lg min-h-90 w-full">
                <section key={session.sessionId}>
                    <h1 className="text-white p-2 rounded-2xl text-5xl bg-blue-700">{session.title}</h1>
                    <p>Session ID: {session.id}</p>
                    <p>Event ID: {session.eventId}</p>
                    <p>Starts At: {session.startsAt}</p>
                    <p>Ends At: {session.endsAt}</p>
                </section>
                <Link className="bg-red-700 text-white p-2 rounded-2xl" href={`/events/${id}/sessions`}>back to sessions</Link>
        </main>
    )
}

export default function ViewDetailSession({params}){
    return(
    <main className="min-h-screen  bg-gray-100 flex flex-col items-center justify-center gap-6p-5">
        <h1 className="text-blue-600 text-8xl font-bold">Events of session</h1>
        <Suspense fallback={<p>loading...</p>}>
            <DetailSession params={params}/>
        </Suspense>
    </main>
    )
}