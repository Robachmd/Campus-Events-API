"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateEventPage() {
const router = useRouter();

const [formData, setFormData] = useState({
title: "",
description: "",
location: "",
startDate: "",
endDate: "",
});

const [error, setError] = useState("");

function handleChange(e) {
const { name, value } = e.target;

setFormData((prev) => ({
    ...prev,
    [name]: value,
}));
}

async function handleSubmit(e) {
e.preventDefault();
setError("");

const token = localStorage.getItem("accessToken");

if (!token) {
    setError("Please log in first.");
    return;
}

try {
    const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/events`,
    {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
    }
    );

    if (!response.ok) {
    throw new Error("Failed to create event.");
    }

    router.push("/events");
    router.refresh();
} catch (error) {
    setError(error.message);
}
}

return (
<main className="mx-auto max-w-2xl p-6">
    <h1 className="mb-6 text-2xl font-bold">
    Create Event
    </h1>

    <form onSubmit={handleSubmit} className="space-y-4">
    <input
        name="title"
        placeholder="Event title"
        value={formData.title}
        onChange={handleChange}
        required
        className="w-full rounded border p-3"
    />

    <textarea
        name="description"
        placeholder="Event description"
        value={formData.description}
        onChange={handleChange}
        required
        className="w-full rounded border p-3"
    />

    <input
        name="location"
        placeholder="Event location"
        value={formData.location}
        onChange={handleChange}
        required
        className="w-full rounded border p-3"
    />

    <input
        type="datetime-local"
        name="startDate"
        value={formData.startDate}
        onChange={handleChange}
        required
        className="w-full rounded border p-3"
    />

    <input
        type="datetime-local"
        name="endDate"
        value={formData.endDate}
        onChange={handleChange}
        required
        className="w-full rounded border p-3"
    />

    {error && (
        <p className="text-red-600">{error}</p>
    )}

    <button
        type="submit"
        className="rounded bg-blue-600 px-5 py-3 text-white"
    >
        Create Event
    </button>
    </form>
</main>
);
}