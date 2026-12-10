import React from 'react';
import { Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-white">
          <div className="bg-indigo-600 p-1.5 rounded-lg">
            <Building2 className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg">EstateHub</span>
        </div>

        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} EstateHub Real Estate Portal. Direct Owner-to-Buyer PropTech Platform.
        </p>

        <div className="flex gap-5 text-xs font-medium">
          <Link to="/" className="hover:text-white transition">Browse</Link>
          <Link to="/add-property" className="hover:text-white transition">List Property</Link>
          <Link to="/favorites" className="hover:text-white transition">Saved Homes</Link>
        </div>
      </div>
    </footer>
  );
}