"use client";

import Link from "next/link";

import React, { useState, useEffect } from "react";

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("Guest");
  const [email, setEmail] = useState("guest@example.com");

  useEffect(() => {
    setMounted(true);

    const savedUsername = sessionStorage.getItem("skinverse_username");
    const savedEmail = sessionStorage.getItem("skinverse_email");
    const savedLogin = sessionStorage.getItem("skinverse_isLoggedIn");

    if (savedLogin === "true" && savedUsername && savedEmail) {
      setIsLoggedIn(true);
      setUsername(savedUsername);
      setEmail(savedEmail);
    } else {
      setIsLoggedIn(false);
      setUsername("Guest");
      setEmail("guest@example.com");
    }
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("skinverse_username");
    sessionStorage.removeItem("skinverse_email");
    sessionStorage.removeItem("skinverse_isLoggedIn");

    setIsLoggedIn(false);
    setUsername("Guest");
    setEmail("guest@example.com");
  };

  if (!mounted) {
    return null;
  }

  return (
    <section className="min-h-screen bg-[#f8f5ef] pt-28 pb-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 border-b border-[#e2d7c8] pb-6">
          <span className="font-[family-name:var(--font-poppins)] text-xs uppercase tracking-[0.3em] text-[#a1722f]">
            Account Overview
          </span>
          <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#4a3f33] md:text-4xl">
            Your Dashboard
          </h1>
        </div>

        <div className="mb-8 rounded-[2rem] border border-[#e2d7c8] bg-white p-8 shadow-sm">
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start">
            <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-amber-400">
              <img
                src="https://static.vecteezy.com/system/resources/thumbnails/009/734/564/small/default-avatar-profile-icon-of-social-media-user-vector.jpg"
                alt="Profile"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex-1 text-center lg:text-left">
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-semibold text-[#4a3f33]">
                {username}
              </h2>
              <p className="mt-2 text-[#73665a]">{email}</p>

              <div className="mt-5 flex flex-wrap justify-center gap-3 lg:justify-start">
                <span className="rounded-full border border-amber-200 bg-amber-100 px-4 py-1 text-xs font-medium uppercase tracking-wide text-amber-800">
                  {isLoggedIn ? "Logged In" : "Guest"}
                </span>
                <span className="rounded-full border border-purple-200 bg-purple-100 px-4 py-1 text-xs font-medium uppercase tracking-wide text-purple-700">
                  Active View
                </span>
              </div>
            </div>

            {isLoggedIn && (
              <button
                onClick={handleLogout}
                className="rounded-full bg-amber-100 px-6 py-3 text-sm font-medium uppercase tracking-widest text-amber-900 transition-colors hover:bg-amber-200"
              >
                Logout
              </button>
            )}
          </div>
        </div>

        {isLoggedIn ? (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-3xl border border-[#e2d7c8] bg-white p-6">
                <p className="text-xs uppercase tracking-widest text-[#8b7d6d]">
                  Total Orders
                </p>
                <h3 className="mt-3 text-4xl font-semibold text-[#8a5a1f]">
                  12
                </h3>
              </div>
              <div className="rounded-3xl border border-[#e2d7c8] bg-white p-6">
                <p className="text-xs uppercase tracking-widest text-[#8b7d6d]">
                  Wishlist Items
                </p>
                <h3 className="mt-3 text-4xl font-semibold text-[#7b5b18]">
                  8
                </h3>
              </div>
              <div className="rounded-3xl border border-[#e2d7c8] bg-white p-6">
                <p className="text-xs uppercase tracking-widest text-[#8b7d6d]">
                  Reward Points
                </p>
                <h3 className="mt-3 text-4xl font-semibold text-[#9a6a20]">
                  1,250
                </h3>
              </div>
              <div className="rounded-3xl border border-[#e2d7c8] bg-white p-6">
                <p className="text-xs uppercase tracking-widest text-[#8b7d6d]">
                  Reviews Submitted
                </p>
                <h3 className="mt-3 text-4xl font-semibold text-[#8f6428]">
                  15
                </h3>
              </div>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <div className="rounded-[2rem] border border-[#e2d7c8] bg-white p-8">
                <h2 className="mb-8 font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[#4a3f33]">
                  Account Information
                </h2>
                <div className="space-y-6">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#8b7d6d]">
                      Full Name
                    </p>
                    <p className="mt-1 font-medium text-[#4a3f33]">
                      {username}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#8b7d6d]">
                      Email Address
                    </p>
                    <p className="mt-1 font-medium text-[#4a3f33]">{email}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#8b7d6d]">
                      Phone Number
                    </p>
                    <p className="mt-1 font-medium text-[#4a3f33]">
                      +91 98XYX XXY98
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#8b7d6d]">
                      Member Since
                    </p>
                    <p className="mt-1 font-medium text-[#4a3f33]">
                      January 2026
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] border border-[#e2d7c8] bg-white p-8">
                <h2 className="mb-8 font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[#4a3f33]">
                  Skin Profile
                </h2>
                <div className="space-y-6">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#8b7d6d]">
                      Skin Type
                    </p>
                    <p className="mt-1 font-medium text-[#4a3f33]">
                      Combination Skin
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#8b7d6d]">
                      Primary Concern
                    </p>
                    <p className="mt-1 font-medium text-[#4a3f33]">
                      Dryness & Uneven Tone
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#8b7d6d]">
                      Skincare Goal
                    </p>
                    <p className="mt-1 font-medium text-[#4a3f33]">
                      Healthy Glow & Hydration
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#8b7d6d]">
                      Mostly Ordered
                    </p>
                    <p className="mt-1 font-medium text-[#4a3f33]">
                      Herbal Serum • Moisturizer • Herbal Oil
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-[2rem] border border-[#e2d7c8] bg-white p-8">
              <h2 className="mb-8 font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[#4a3f33]">
                Recent Orders
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#e2d7c8]">
                      <th className="py-4 text-left text-xs font-medium uppercase tracking-widest text-[#4a3f33] font-[family-name:var(--font-poppins)]">
                        Order ID
                      </th>
                      <th className="py-4 text-left text-xs font-medium uppercase tracking-widest text-[#4a3f33] font-[family-name:var(--font-poppins)]">
                        Product
                      </th>
                      <th className="py-4 text-left text-xs font-medium uppercase tracking-widest text-[#4a3f33] font-[family-name:var(--font-poppins)]">
                        Date
                      </th>
                      <th className="py-4 text-left text-xs font-medium uppercase tracking-widest text-[#4a3f33] font-[family-name:var(--font-poppins)]">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-[#73665a]">
                    <tr className="border-b border-[#f2ebe1]">
                      <td className="py-5 font-medium text-[#5b4f43]">
                        #SV1024
                      </td>
                      <td>Herbal Serum</td>
                      <td>15 Jul 2026</td>
                      <td>
                        <span className="rounded-full border border-green-200 bg-green-100 px-3 py-1 text-xs uppercase tracking-wide text-green-700 font-[family-name:var(--font-poppins)]">
                          Delivered
                        </span>
                      </td>
                    </tr>

                    <tr className="border-b border-[#f2ebe1]">
                      <td className="py-5 font-medium text-[#5b4f43]">
                        #SV1021
                      </td>
                      <td>Moisturizer</td>
                      <td>10 Jul 2026</td>
                      <td>
                        <span className="rounded-full border border-green-200 bg-green-100 px-3 py-1 text-xs uppercase tracking-wide text-green-700 font-[family-name:var(--font-poppins)]">
                          Delivered
                        </span>
                      </td>
                    </tr>

                    <tr>
                      <td className="py-5 font-medium text-[#5b4f43]">
                        #SV1018
                      </td>
                      <td>Herbal Cream</td>
                      <td>04 Jul 2026</td>
                      <td>
                        <span className="rounded-full border border-amber-200 bg-amber-100 px-3 py-1 text-xs uppercase tracking-wide text-amber-800 font-[family-name:var(--font-poppins)]">
                          Out for Delivery
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-[2rem] border border-[#e2d7c8] bg-white p-12 text-center shadow-sm">
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[#4a3f33]">
              Guest View
            </h2>
            <p className="mt-3 text-[#73665a]">
              <Link
                href="/login"
                className="font-medium text-amber-700 hover:text-amber-800"
              >
                Login
              </Link>{" "}
              to see your account information.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
