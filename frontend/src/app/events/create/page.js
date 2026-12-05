'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateEventPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    eventDate: '',
    category: '',
    isPublished: false,
  });

  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!formData.eventDate) {
      setError('Please select an event date.');
      return;
    }

    const eventDate = new Date(formData.eventDate);

    if (Number.isNaN(eventDate.getTime())) {
      setError('Please enter a valid event date.');
      return;
    }

    if (
      image &&
      !['image/jpeg', 'image/png', 'image/webp'].includes(image.type)
    ) {
      setError('Only JPEG, PNG, and WebP images are allowed.');
      return;
    }

    if (image && image.size > 2 * 1024 * 1024) {
      setError('Image size must not exceed 2 MB.');
      return;
    }

    const accessToken = sessionStorage.getItem('accessToken');

    if (!accessToken) {
      setError('Please log in before creating an event.');
      router.push('/login');
      return;
    }

    setIsSubmitting(true);

    try {
      // Step 1: Create the event.
      const response = await fetch('/api/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          ...formData,
          eventDate: eventDate.toISOString(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        const message = Array.isArray(result.message)
          ? result.message.join(', ')
          : result.message;
        throw new Error(message || 'Failed to create event.');
      }

      const eventData = result.data ?? result;
      const event = eventData.event ?? eventData;

      if (!event.id) {
        throw new Error(
          'Event was created, but the event ID was not returned.',
        );
      }

      // Step 2: Upload the optional event image.
      if (image) {
        const uploadData = new FormData();
        uploadData.append('file', image);

        const uploadResponse = await fetch(`/api/events/${event.id}/image`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          body: uploadData,
        });

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok) {
          const message = Array.isArray(uploadResult.message)
            ? uploadResult.message.join(', ')
            : uploadResult.message;
          throw new Error(
            `Event created, but image upload failed: ${message || 'Upload failed.'}`,
          );
        }
      }

      router.push(`/events/${event.id}`);
      router.refresh();
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6 text-gray-600">
      <h1 className="mb-6 text-2xl font-bold">Create Event</h1>

      <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-4">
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

        <div>
          <label htmlFor="image" className="mb-2 block font-medium">
            Event image (optional)
          </label>

          <input
            id="image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setImage(e.target.files?.[0] ?? null)}
            className="w-full rounded border bg-white p-3"
          />

          <p className="mt-1 text-sm text-gray-500">
            JPEG, PNG or WebP. Maximum 2 MB.
          </p>

          {image && (
            <p className="mt-1 text-sm text-gray-600">Selected: {image.name}</p>
          )}
        </div>

        {error && <p className="text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded bg-blue-600 px-5 py-3 text-white disabled:opacity-50"
        >
          {isSubmitting ? 'Creating event...' : 'Create Event'}
        </button>
      </form>
    </main>
  );
}
