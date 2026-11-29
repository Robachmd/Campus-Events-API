"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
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

    const response = await fetch(`${apiUrl}/auth/login`, {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
    throw new Error(data.message || "Login failed.");
    }

    sessionStorage.setItem("accessToken", data.accessToken);
    sessionStorage.setItem("refreshToken", data.refreshToken);

    router.push("/events");
} catch (err) {
    setError(err.message || "Something went wrong.");
} finally {
    setLoading(false);
}
}

return (
<main className="flex flex-col items-center justify-center min-h-screen text-gray-600 bg-gray-100 p-6">
    <h1 className="mb-6 text-2xl font-bold">Login</h1>

    <form onSubmit={handleSubmit} className="space-y-4">
    <input type="email" placeholder="Email"value={email}
        onChange={(e) => setEmail(e.target.value)} required className="w-full rounded border p-3"/>

    <input type="password" placeholder="Password" value={password}
        onChange={(e) => setPassword(e.target.value)} required className="w-full rounded border p-3"/>

    {error && <p className="text-red-600">{error}</p>}

    <button type="submit" disabled={loading}
        className="w-full rounded bg-blue-600 p-3 text-white disabled:opacity-50" >
        {loading ? "Logging in..." : "Login"}
    </button>
    </form>
</main>
);
}
