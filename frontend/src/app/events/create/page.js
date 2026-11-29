
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateEventPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    eventDate: "",
    category: "",
    isPublished: false,
  });

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!formData.eventDate) {
      setError("Please select an event date.");
      return;
    }

    const eventDate = new Date(formData.eventDate);

    if (Number.isNaN(eventDate.getTime())) {
      setError("Please enter a valid event date.");
      return;
    }

    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    if (!apiUrl) {
      setError("API URL is not configured.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`${apiUrl}/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          ...formData,
          eventDate: eventDate.toISOString(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const message = Array.isArray(data.message)
          ? data.message.join(", ")
          : data.message;

        throw new Error(message || "Failed to create event.");
      }

      router.push("/events");
      router.refresh();
    } catch (error) {
      setError(error.message || "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-gray-600 bg-gray-100 p-6">
      <h1 className="mb-6 text-2xl font-bold">
        Create Event
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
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
          type="text"
          name="location"
          placeholder="Event location"
          value={formData.location}
          onChange={handleChange}
          required
          className="w-full rounded border p-3"
        />

        <input
          type="datetime-local"
          name="eventDate"
          value={formData.eventDate}
          onChange={handleChange}
          required
          className="w-full rounded border p-3"
        />

        <input
          type="text"
          name="category"
          placeholder="Event category"
          value={formData.category}
          onChange={handleChange}
          required
          className="w-full rounded border p-3"
        />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isPublished"
            checked={formData.isPublished}
            onChange={handleChange}
          />

          Publish event immediately
        </label>

        {error && (
          <p className="text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded bg-blue-600 px-5 py-3 text-white disabled:opacity-50"
        >
          {isSubmitting ? "Creating..." : "Create Event"}
        </button>
      </form>
    </main>
  );
}
