"use client";

import { useState, type FormEvent } from "react";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // TODO: add login logic here
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left side - Branding */}
      <div className="md:w-1/2 bg-gradient-to-br from-primary to-blue-600 p-8 flex flex-col justify-between text-white">
        <h1 className="text-3xl font-bold">Welcome back</h1>
        <p className="opacity-90">Sign in to continue</p>
      </div>

      {/* Right side - Form */}
      <div className="md:w-1/2 p-8 flex items-center justify-center">
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
          <input
            type="email"
            placeholder="Email"
            required
            className="w-full border p-2 rounded"
          />

          <input
            type="password"
            placeholder="Password"
            required
            className="w-full border p-2 rounded"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
