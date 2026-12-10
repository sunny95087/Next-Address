import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-5">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 mx-auto">
        <Compass className="w-8 h-8" />
      </div>
      <h1 className="text-5xl font-extrabold text-slate-900">404</h1>
      <h2 className="text-xl font-bold text-slate-800">Page Not Found</h2>
      <p className="text-sm text-slate-500">
        The property or page you're looking for may have been moved, sold, or doesn't exist.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-indigo-700 shadow-md shadow-indigo-200 transition"
      >
        <Home className="w-4 h-4" /> Back to Explore Homes
      </Link>
    </div>
  );
}