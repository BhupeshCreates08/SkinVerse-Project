"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function BannerSection() {
  const router = useRouter();

  const [showModal, setShowModal] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isSignedUp, setIsSignedUp] = useState(false);

  useEffect(() => {
    const savedUser = sessionStorage.getItem("skinverse_username");
    const savedEmail = sessionStorage.getItem("skinverse_email");
    const isLoggedIn = sessionStorage.getItem("skinverse_isLoggedIn");

    if (savedUser && savedEmail && isLoggedIn === "true") {
      setIsSignedUp(true);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const err = {};
    if (username.trim().length < 3) err.username = "Incorrect username";
    if (!email.match(/^\S+@\S+\.\S+$/)) err.email = "Incorrect mail id";
    if (password.length < 6) err.password = "Incorrect password";

    setErrors(err);

    if (Object.keys(err).length === 0) {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrors({ email: data.error });
        return;
      }

      sessionStorage.setItem("skinverse_username", username);
      sessionStorage.setItem("skinverse_email", email);
      sessionStorage.setItem("skinverse_isLoggedIn", "true");

      setShowModal(false);
      setIsSignedUp(true);
      setUsername("");
      setEmail("");
      setPassword("");
      router.push("/Profile");
    }
  };

  return (
    <>
      <section className="relative isolate h-dvh w-full overflow-hidden rounded-b-[1rem] bg-neutral-secondary-soft">
        <video
          className="absolute inset-0 z-0 h-full w-full object-cover object-top"
          src="/banner-video.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/35 via-black/10 to-transparent" />
        <div className="relative z-10 flex h-full w-full items-center">
          <div className="mx-auto w-full max-w-screen-xl px-4">
            <h1 className="max-w-md font-[family-name:var(--font-playfair)] text-4xl font-semibold leading-tight tracking-wide text-white drop-shadow-lg md:text-5xl">
              Pure & Gentle Skincare Inspired By Nature
            </h1>
            <p className="mt-5 max-w-sm text-base font-light leading-relaxed text-white/85 drop-shadow-md md:text-lg">
              Experience luxurious formulas powered by carefully selected
              ingredients for healthier, radiant-looking skin
            </p>

            {!isSignedUp && (
              <button
                onClick={() => setShowModal(true)}
                className="mt-8 rounded-full bg-brand px-8 py-3 text-sm font-medium uppercase tracking-widest text-white shadow-lg transition-colors duration-300 hover:bg-white hover:text-heading"
              >
                Sign Up
              </button>
            )}
          </div>
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div
            className="absolute inset-0 bg-[#292524]/60 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#e7ddd1] bg-[#fafaf9] p-7 shadow-2xl">
            <button
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 text-[#78716c] hover:text-[#44403c]"
            >
              ✕
            </button>

            <p className="text-xs font-medium uppercase tracking-[0.35em] text-amber-700">
              Join Us
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#292524]">
              Sign Up
            </h2>
            <p className="mt-2 text-sm text-[#78716c]">
              Create your account to continue.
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
                Create Account
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-[#78716c]">
              Do you already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-amber-700 hover:text-amber-800"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
