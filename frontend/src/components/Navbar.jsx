import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Building2, Heart, PlusCircle, LayoutDashboard, ShieldCheck, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) =>
    location.pathname === path
      ? 'text-indigo-600 bg-indigo-50/80 font-semibold'
      : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-100/70';

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="bg-gradient-to-tr from-indigo-600 to-violet-600 p-2 rounded-xl text-white shadow-md shadow-indigo-200 group-hover:scale-105 transition">
            <Building2 className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            Estate<span className="text-indigo-600">Hub</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-1.5 sm:gap-2 text-sm font-medium">
          <Link to="/" className={`px-3 py-2 rounded-lg transition ${isActive('/')}`}>
            Explore
          </Link>

          {user ? (
            <>
              <Link
                to="/favorites"
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition ${isActive('/favorites')}`}
              >
                <Heart className="w-4 h-4" />
                <span className="hidden sm:inline">Saved</span>
                {user.favorites?.length > 0 && (
                  <span className="bg-rose-100 text-rose-600 text-xs font-bold px-1.5 py-0.2 rounded-full">
                    {user.favorites.length}
                  </span>
                )}
              </Link>

              <Link
                to="/add-property"
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition ${isActive('/add-property')}`}
              >
                <PlusCircle className="w-4 h-4" />
                <span className="hidden md:inline">List Property</span>
              </Link>

              <Link
                to="/dashboard"
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition ${isActive('/dashboard')}`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>

              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3.5 py-1.5 rounded-full text-xs font-bold shadow-sm hover:opacity-95 transition ml-1"
                >
                  <ShieldCheck className="w-4 h-4" /> Admin
                </Link>
              )}

              <button
                onClick={handleLogout}
                title="Logout"
                className="flex items-center gap-1 text-slate-500 hover:text-rose-600 hover:bg-rose-50 px-3 py-2 rounded-lg transition ml-1"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2 ml-2">
              <Link
                to="/login"
                className="text-slate-700 hover:text-indigo-600 px-3.5 py-2 rounded-lg font-semibold transition"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="bg-slate-900 text-white px-4 py-2 rounded-xl font-semibold hover:bg-indigo-600 shadow-sm transition"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}