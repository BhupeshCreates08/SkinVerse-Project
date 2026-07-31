"use client";

import Link from "next/link";
import React from "react";
import { useCart } from "../../context/CartContext";

export default function Header() {
  const { totalCount } = useCart();

  return (
    <nav className="bg-neutral-primary fixed w-full z-20 top-0 start-0 border-b border-default">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4 gap-4">
        <a className="flex items-center space-x-3 rtl:space-x-reverse">
          <img src="/favicon.ico" className="h-10  w-10" alt="SkinVerse Logo" />
          <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">
            SkinVerse
          </span>
        </a>

        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
              <svg
                className="w-4 h-4 text-body"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 20"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="m19 19-4-4M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Z"
                />
              </svg>
            </div>
            <input
              type="text"
              className="block w-full rounded-base ps-10 p-2 text-sm text-heading bg-neutral-secondary-soft border border-default focus:outline-none focus:ring-2 focus:ring-brand"
              placeholder="Search products..."
            />
          </div>
        </div>

        <button
          data-collapse-toggle="navbar-default"
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary"
          aria-controls="navbar-default"
          aria-expanded="false"
        ></button>

        <div className="hidden w-full md:block md:w-auto" id="navbar-default">
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
            <li>
              <Link
                href={"/"}
                className="block py-2 px-3 text-white bg-brand rounded md:bg-transparent md:text-fg-brand md:p-0"
                aria-current="page"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href={"/about-us"}
                className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href={"/Product"}
                className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0"
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                href={"/Profile"}
                className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0"
              >
                Profile
              </Link>
            </li>
            <li>
              <Link
                href={"/Contact"}
                className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                href={"/CartF"}
                className="flex items-center gap-2 text-heading hover:text-brand"
              >
                <div className="relative">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-2 2h12M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM17 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
                    />
                  </svg>
                  <span className="absolute -top-2 -right-2 flex items-center justify-center w-4 h-4 rounded-full bg-brand text-white text-[10px]">
                    {totalCount}
                  </span>
                </div>
                <span className="text-sm font-medium">View Cart</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:hidden w-full order-3">
          <div className="relative w-full">
            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
              <svg
                className="w-4 h-4 text-body"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 20"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="m19 19-4-4M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Z"
                />
              </svg>
            </div>
            <input
              type="text"
              className="block w-full rounded-base ps-10 p-2 text-sm text-heading bg-neutral-secondary-soft border border-default focus:outline-none focus:ring-2 focus:ring-brand"
              placeholder="Search products..."
            />
          </div>
        </div>
      </div>
    </nav>
  );
}