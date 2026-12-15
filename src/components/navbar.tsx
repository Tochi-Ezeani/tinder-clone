"use client";
import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";

export default function Navbar() {
  const { signOut, user } = useAuth();

  return (
    <nav className="z-50 relative border-b border-gray-200/50 bg-slate-900 dark:border-gray-700/50">
      <div className="container px-6 mx-auto">
        <div className="h-16 flex justify-between items-center">
          <Link href="/" className="flex space-x-3 items-center">
            <span className="font-bold text-xl bg-linear-to-r from-gray-200 to-gray-700 bg-clip-text text-transparent dark:from-white dark:to-gray-200">
              Breeder
            </span>
          </Link>
          <div className="hidden space-x-8 items-center md:flex">
            <Link
              href="/matches"
              className="font-medium text-gray-700 transition-colors duration-200 hover:text-pink-600 dark:text-gray-300 dark:hover:text-pink-400"
            >
              Discover
            </Link>
            <Link
              href="/matches/list"
              className="font-medium text-gray-700 transition-colors duration-200 hover:text-pink-600 dark:text-gray-300 dark:hover:text-pink-400"
            >
              Matches
            </Link>
            <Link
              href="/chat"
              className="font-medium text-gray-700 transition-colors duration-200 hover:text-pink-600 dark:text-gray-300 dark:hover:text-pink-400"
            >
              Messages
            </Link>
            <Link
              href="/profile"
              className="font-medium text-gray-700 transition-colors duration-200 hover:text-pink-600 dark:text-gray-300 dark:hover:text-pink-400"
            >
              Profile
            </Link>
          </div>
          {user ? (
            <button
              onClick={signOut}
              className="rounded-lg shadow-md inline-flex items-center bg-linear-to-r from-red-500 to-red-600 font-medium text-sm text-white transition-all duration-200 hover:shadow-lg hover:from-red-600 hover:to-red-700 px-4 py-2"
            >
              <svg
                className="size-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              Sign Out
            </button>
          ) : (
            <Link
              href="/auth"
              className="rounded-lg shadow-md inline-flex items-center bg-linear-to-r from-pink-500 to-red-500 font-medium text-sm text-white transition-all duration-200 hover:shadow-lg hover:from-pink-600 hover:to-red-600 px-4 py-2"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}