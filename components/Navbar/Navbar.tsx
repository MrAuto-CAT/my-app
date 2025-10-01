"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-white/60 backdrop-blur-sm dark:bg-black/50 border-b border-gray-200 dark:border-neutral-800">
      <nav className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-semibold text-lg">
            Joseph
          </Link>
        </div>

        <div className="hidden sm:flex items-center gap-6">
          <Link href="#about" className="hover:underline">
            About
          </Link>
          <Link href="#projects" className="hover:underline">
            Projects
          </Link>
          <Link href="#contact" className="hover:underline">
            Contact
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="sm:hidden">
          <button
            aria-label="Toggle menu"
            className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2"
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="w-6 h-6"
            >
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu items */}
      {open && (
        <div className="sm:hidden border-t border-gray-100 dark:border-neutral-800 bg-white/95 dark:bg-black/80">
          <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-3 flex flex-col gap-2">
            <Link href="#about" className="py-2 px-1 hover:bg-gray-50 rounded">
              About
            </Link>
            <Link href="#projects" className="py-2 px-1 hover:bg-gray-50 rounded">
              Projects
            </Link>
            <Link href="#contact" className="py-2 px-1 hover:bg-gray-50 rounded">
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
