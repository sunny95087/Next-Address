import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, BedDouble, Maximize, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function PropertyCard({ property }) {
  const { user, toggleFavorite } = useAuth();
  const isFav = user?.favorites?.includes(property._id);

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-indigo-950/5 hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Image Container */}
      <div className="relative h-56 overflow-hidden bg-slate-100">
        <img
          src={property.imageUrl}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-80" />

        {/* Purpose Badge */}
        <span
          className={`absolute top-3.5 left-3.5 text-xs font-bold px-3 py-1 rounded-full shadow-sm backdrop-blur-md ${
            property.purpose === 'Sale'
              ? 'bg-emerald-500/95 text-white'
              : 'bg-indigo-600/95 text-white'
          }`}
        >
          For {property.purpose}
        </span>

        {/* Favorite Heart Button */}
        <button
          onClick={() => toggleFavorite(property._id)}
          className="absolute top-3.5 right-3.5 p-2.5 bg-white/90 backdrop-blur-md rounded-full shadow-md hover:scale-110 active:scale-95 transition"
          title="Save to Favorites"
        >
          <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-slate-700'}`} />
        </button>

        {/* Price Overlay on Bottom-Left of Image */}
        <div className="absolute bottom-3.5 left-3.5 text-white">
          <p className="font-extrabold text-xl tracking-tight drop-shadow">
            ₹{property.price.toLocaleString()}
            {property.purpose === 'Rent' && (
              <span className="text-xs font-medium text-slate-200"> /month</span>
            )}
          </p>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs font-semibold text-indigo-600 mb-1">
            <span>{property.type.toUpperCase()}</span>
            <span className="text-slate-400 font-normal">
              ₹{Math.round(property.price / property.areaSqft).toLocaleString()}/sq.ft
            </span>
          </div>

          <h3 className="font-bold text-lg text-slate-900 line-clamp-1 group-hover:text-indigo-600 transition">
            {property.title}
          </h3>

          <p className="text-slate-500 text-sm flex items-center gap-1 mt-1.5">
            <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="truncate">{property.locality}, {property.city}</span>
          </p>
        </div>

        {/* Specs Bar */}
        <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-600">
          {property.bhk > 0 ? (
            <span className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg">
              <BedDouble className="w-4 h-4 text-indigo-500" /> {property.bhk} BHK
            </span>
          ) : (
            <span className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg">
              {property.type}
            </span>
          )}

          <span className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg">
            <Maximize className="w-4 h-4 text-emerald-500" /> {property.areaSqft} sq.ft
          </span>

          <Link
            to={`/property/${property._id}`}
            className="inline-flex items-center gap-1 text-indigo-600 font-bold hover:text-indigo-800 transition"
          >
            Details <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}