
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
const router = useRouter();
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");
const [loading, setLoading] = useState(false);

async function handleSubmit(e) {
e.preventDefault();
setError("");
setLoading(true);

try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    const response = await fetch(`${apiUrl}/auth/register`, {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
    throw new Error(
        Array.isArray(data.message)
        ? data.message.join(", ")
        : data.message || "Registration failed."
    );
    }

    router.push("/login");
} catch (err) {
    setError(err.message || "Something went wrong.");
} finally {
    setLoading(false);
}
}

return (
<div className="flex flex-col items-center justify-center p-6 min-h-screen text-gray-600 bg-gray-100 rounded-lg shadow-md">
    <h1 className="mb-6 text-2xl font-bold">Create Account</h1>
    <div className="flex flex-col ">
        <form onSubmit={handleSubmit} className="space-y-4">
            <input type="email" placeholder="Email" value={email}
                onChange={(e) => setEmail(e.target.value)} required className="w-full rounded border p-3" />

            <input type="password" placeholder="Password" value={password}
                onChange={(e) => setPassword(e.target.value)} required className="w-full rounded border p-3" />

            {error && <p className="text-red-600">{error}</p>}

            <button type="submit" disabled={loading} className="w-full rounded bg-blue-600 p-3 text-white disabled:opacity-50" >
                {loading ? "Registering..." : "Register"}
            </button>
        </form>

    </div>
</div>
);
}
