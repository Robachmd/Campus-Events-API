"use client";

import { useEffect } from "react";
import { io } from "socket.io-client";

const API_ORIGIN = process.env.NEXT_PUBLIC_API_URL
    ? new URL(process.env.NEXT_PUBLIC_API_URL).origin
    : "http://localhost:3000";

interface CampusEvent {
    id: string;
    title: string;
    description: string;
    location: string;
    eventDate: string;
    category: string;
    isPublished: boolean;
    organizerId: number;
}

interface EventsLiveUpdatesProps {
    accessToken: string | null;
    onEventCreated: (event: CampusEvent) => void;
}

export default function EventsLiveUpdates({
    accessToken,
    onEventCreated,
}: EventsLiveUpdatesProps) {
    useEffect(() => {
        if (!accessToken) return;

        const socket = io(`${API_ORIGIN}/events`, {
            auth: { token: accessToken },
        });

        socket.on("event:created", onEventCreated);

        return () => {
            socket.off("event:created", onEventCreated);
            socket.disconnect();
        };
    }, [accessToken, onEventCreated]);

    return null;
}