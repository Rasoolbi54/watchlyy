// app/not-found.js
'use client';

import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-4 dark:bg-gray-800">
      <h1 className="text-4xl font-bold text-gray-900 mb-4 dark:text-gray-300">404 - Page Not Found</h1>
      <p className="text-gray-800 font-semibold dark:text-gray-300 text-lg mb-6">
        Sorry, the page you're looking for doesn't exist.
      </p>
      <Link
        href="/"
        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
      >
        Go Home
      </Link>
    </main>
  );
}
