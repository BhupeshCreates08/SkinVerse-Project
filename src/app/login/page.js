"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();

    let newErrors = {};

    if (username.length < 3) {
      newErrors.username = "Incorrect username";
    }

    if (!email.includes("@") || !email.includes(".")) {
      newErrors.email = "Incorrect email";
    }

    if (password.length < 6) {
      newErrors.password = "Incorrect password";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrors({ password: data.error });
        return;
      }

      sessionStorage.setItem("skinverse_username", data.username);
      sessionStorage.setItem("skinverse_email", data.email);
      sessionStorage.setItem("skinverse_isLoggedIn", "true");

      router.push("/Profile");
    }
  };

  return (
    <section className="min-h-screen bg-neutral-primary pt-28 pb-16 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-[#e7ddd1] bg-[#fafaf9] p-7 shadow-lg">
        <p className="text-xs font-medium uppercase tracking-[0.35em] text-amber-700">
          Welcome Back
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#292524]">
          Login
        </h1>
        <p className="mt-2 text-sm text-[#78716c]">
          Sign in to continue to your account.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-2xl border border-[#e7ddd1] bg-white px-4 py-3 text-[#292524] outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
            />
            {errors.username && (
              <p className="mt-1 text-sm text-red-600">{errors.username}</p>
            )}
          </div>

          <div>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-[#e7ddd1] bg-white px-4 py-3 text-[#292524] outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-[#e7ddd1] bg-white px-4 py-3 text-[#292524] outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-600">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-amber-500 px-6 py-3 text-sm font-medium uppercase tracking-widest text-white transition-colors hover:bg-amber-600"
          >
            Login
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-[#78716c]">
          Don&apos;t have an account?{" "}
          <Link
            href="/"
            className="font-medium text-amber-700 hover:text-amber-800"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </section>
  );
}
