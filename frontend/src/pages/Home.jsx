import React, { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, LayoutGrid, Map, Sparkles, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import API from '../api';
import PropertyCard from '../components/PropertyCard';
import PropertyMap from '../components/PropertyMap';

const QUICK_CITIES = ['All Cities', 'Bengaluru', 'Mumbai', 'Delhi', 'Noida', 'Dehradun', 'Pune'];

export default function Home() {
  const [properties, setProperties] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [filters, setFilters] = useState({
    search: '',
    purpose: '',
    type: '',
    bhk: '',
    minPrice: '',
    maxPrice: '',
    sort: 'newest'
  });

  const fetchProperties = async (overrideFilters = filters, targetPage = 1) => {
    setLoading(true);
    try {
      const params = { page: targetPage, limit: 9 };
      Object.entries(overrideFilters).forEach(([key, val]) => {
        if (val) params[key] = val;
      });
      const { data } = await API.get('/properties', { params });
      setProperties(data.properties);
      setTotalCount(data.totalCount);
      setPage(data.currentPage);
      setTotalPages(data.totalPages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties(filters, 1);
  }, []);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProperties(filters, 1);
  };

  const handleQuickCity = (city) => {
    const updated = { ...filters, search: city === 'All Cities' ? '' : city };
    setFilters(updated);
    fetchProperties(updated, 1);
  };

  const resetFilters = () => {
    const empty = { search: '', purpose: '', type: '', bhk: '', minPrice: '', maxPrice: '', sort: 'newest' };
    setFilters(empty);
    fetchProperties(empty, 1);
  };

  return (
    <div>
      {/* Architectural Hero Section */}
      <div className="relative bg-slate-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80"
          alt="Modern Architecture"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-900/80 to-[#F6F8FB]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16">
          <div className="max-w-2xl mb-8">
            <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/15 text-emerald-300 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Verified Properties Across India
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Discover a place you'll love to live.
            </h1>
            <p className="text-slate-300 mt-3 text-base sm:text-lg">
              Browse curated apartments, luxury villas, and commercial spaces—connect directly with verified owners.
            </p>
          </div>

          {/* Floating Glassmorphic Search Panel */}
          <form
            onSubmit={handleSearchSubmit}
            className="bg-white/95 backdrop-blur-xl p-4 sm:p-5 rounded-2xl text-slate-800 shadow-2xl shadow-slate-950/20 border border-white grid grid-cols-1 md:grid-cols-4 gap-3"
          >
            <div className="md:col-span-2 flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus-within:border-indigo-500 focus-within:bg-white transition">
              <Search className="w-5 h-5 text-indigo-500 mr-2.5 shrink-0" />
              <input
                type="text"
                name="search"
                value={filters.search}
                onChange={handleFilterChange}
                placeholder="Search by city, locality, or landmark..."
                className="w-full bg-transparent outline-none text-sm font-medium"
              />
            </div>

            <select
              name="purpose"
              value={filters.purpose}
              onChange={handleFilterChange}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium outline-none focus:border-indigo-500"
            >
              <option value="">Buy or Rent (All)</option>
              <option value="Sale">Buy Property</option>
              <option value="Rent">Rent Property</option>
            </select>

            <button
              type="submit"
              className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold rounded-xl py-2.5 px-5 hover:opacity-95 shadow-md shadow-indigo-200 transition"
            >
              Search Homes
            </button>

            <select
              name="type"
              value={filters.type}
              onChange={handleFilterChange}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none"
            >
              <option value="">All Property Types</option>
              <option value="Apartment">Apartment</option>
              <option value="Villa">Villa</option>
              <option value="Plot">Plot / Land</option>
              <option value="Commercial">Commercial</option>
            </select>

            <select
              name="bhk"
              value={filters.bhk}
              onChange={handleFilterChange}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none"
            >
              <option value="">Any BHK</option>
              <option value="1">1 BHK</option>
              <option value="2">2 BHK</option>
              <option value="3">3 BHK</option>
              <option value="4">4+ BHK</option>
            </select>

            <div className="flex gap-2">
              <input
                type="number"
                name="minPrice"
                value={filters.minPrice}
                onChange={handleFilterChange}
                placeholder="Min ₹"
                className="w-1/2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none"
              />
              <input
                type="number"
                name="maxPrice"
                value={filters.maxPrice}
                onChange={handleFilterChange}
                placeholder="Max ₹"
                className="w-1/2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none"
              />
            </div>

            <div className="flex gap-2">
              <select
                name="sort"
                value={filters.sort}
                onChange={handleFilterChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none"
              >
                <option value="newest">Sort: Newest</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
              <button
                type="button"
                onClick={resetFilters}
                title="Reset Filters"
                className="px-3 py-2 text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200 transition"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Quick City Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 mt-5">
            <span className="text-xs font-semibold text-slate-500 mr-1">Popular Cities:</span>
            {QUICK_CITIES.map((city) => {
              const active =
                (city === 'All Cities' && !filters.search) ||
                filters.search.toLowerCase() === city.toLowerCase();
              return (
                <button
                  key={city}
                  onClick={() => handleQuickCity(city)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600'
                  }`}
                >
                  {city}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-indigo-600" />
            Featured Listings
            <span className="text-sm font-semibold bg-indigo-50 text-indigo-600 px-2.5 py-0.5 rounded-full">
              {totalCount}
            </span>
          </h2>

          {/* Grid / Map View Switcher */}
          <div className="flex bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition ${
                viewMode === 'grid'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <LayoutGrid className="w-4 h-4" /> Grid
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition ${
                viewMode === 'map'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
               Map
            </button>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="bg-white rounded-2xl border border-slate-200 overflow-hidden animate-pulse">
                <div className="h-56 bg-slate-200" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-slate-200 rounded w-1/3" />
                  <div className="h-5 bg-slate-200 rounded w-3/4" />
                  <div className="h-4 bg-slate-200 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-lg font-semibold text-slate-800">No matching properties found</p>
            <p className="text-sm text-slate-500 mt-1">Try clearing your filters or selecting another city.</p>
            <button
              onClick={resetFilters}
              className="mt-4 bg-indigo-600 text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-700"
            >
              Reset All Filters
            </button>
          </div>
        ) : viewMode === 'map' ? (
          <PropertyMap properties={properties} />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {properties.map((prop) => (
                <PropertyCard key={prop._id} property={prop} />
              ))}
            </div>

            {/* Pagination Bar */}
            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-3">
                <button
                  disabled={page <= 1}
                  onClick={() => fetchProperties(filters, page - 1)}
                  className="flex items-center gap-1 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>
                <span className="text-sm font-semibold text-slate-600 px-3">
                  Page {page} of {totalPages}
                </span>
                <button
                  disabled={page >= totalPages}
                  onClick={() => fetchProperties(filters, page + 1)}
                  className="flex items-center gap-1 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}