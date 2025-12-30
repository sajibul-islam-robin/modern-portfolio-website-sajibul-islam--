import React from 'react';
import { Link } from 'wouter';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-900">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-slate-dark dark:text-white mb-4">404</h1>
        <p className="text-xl text-gray-text dark:text-gray-400 mb-8">
          Page not found
        </p>
        <Link href="/">
          <a className="px-6 py-3 bg-teal-accent text-white rounded-lg hover:bg-teal-accent/90 transition-colors font-medium">
            Go Home
          </a>
        </Link>
      </div>
    </div>
  );
}

