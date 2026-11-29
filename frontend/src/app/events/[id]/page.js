import Link from "next/link";
import { Suspense } from "react";
import { getEventById } from "@/lib/api";

async function EventsDetails({params}) {
    const {id} = await params;
    let event;
    try{
        event = await getEventById(id)
    }catch(error){
        return <p className="text-red-700">{error.message}</p>
    }
    return(
        <div className="bg-white rounded-2xl shadow-2xl size-fit ">
        <h1  className="bg-blue-700 size-fit p-2 mx-10 rounded-2xl ">Event {event.id} Detail Information</h1>

        <section className=" text-blue-500 gap-4 p-8 flex flex-col">
                <h1 className="font-extrabold"> {event.title}</h1>
                <p>{event.description}</p>
                <p>Location: {event.location}</p>
                <p>Category: {event.category}</p>
                <p>Date: {new Date(event.eventDate).toLocaleString()}</p>
                <p>published: {event.isPublished?'Yes':'No'}</p>
                <div className="flex justify-center ">
                <Link className="bg-blue-700 p-2 shadow-2xl rounded-2xl  text-white" href={`/events/${event.id}/sessions`}>view session</Link><br />
                </div>
                <div className="flex justify-center">
                <Link className="shadow-2xl text-center size-fit bg-red-500 p-2 rounded-2xl text-white" href="/events">back to event</Link>
                </div>
        </section>

        </div>
    )
}

export default function EventPage({params}){
    return(
        <main className="bg-gray-100 min-h-screen flex flex-col items-center justify-center p-4 gap-4">
        <Suspense fallback={<p className="p-8">loading event detail</p>}>
            <EventsDetails  params={params}/>
        </Suspense>

        </main>
    )
}
