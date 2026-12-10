import React, { useState, useEffect } from 'react';
import { Scale, X } from 'lucide-react';
import API from '../api';
import PropertyCard from '../components/PropertyCard';

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/favorites')
      .then(({ data }) => setFavorites(data))
      .finally(() => setLoading(false));
  }, []);

  const toggleCompare = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      if (selectedIds.length >= 3) {
        return alert('You can compare up to 3 properties at a time.');
      }
      setSelectedIds([...selectedIds, id]);
    }
  };

  const comparedProperties = favorites.filter((p) => selectedIds.includes(p._id));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">My Saved Properties ({favorites.length})</h1>
          <p className="text-sm text-slate-500">Select 2 to 3 saved properties below to compare them side by side.</p>
        </div>
        {selectedIds.length > 0 && (
          <button
            onClick={() => setSelectedIds([])}
            className="text-xs bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg hover:bg-slate-300"
          >
            Clear Comparison ({selectedIds.length})
          </button>
        )}
      </div>

      {/* Side-by-Side Comparison Table */}
      {comparedProperties.length >= 2 && (
        <div className="bg-white rounded-2xl border-2 border-indigo-200 shadow-md overflow-x-auto">
          <div className="bg-indigo-50 px-6 py-4 border-b border-indigo-100 flex items-center justify-between">
            <h2 className="font-bold text-indigo-900 flex items-center gap-2">
              <Scale className="w-5 h-5 text-indigo-600" /> Side-by-Side Property Comparison
            </h2>
            <button onClick={() => setSelectedIds([])} className="text-slate-500 hover:text-slate-800">
              <X className="w-5 h-5" />
            </button>
          </div>

          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b bg-slate-50">
                <th className="p-4 font-semibold text-slate-500 w-44">Feature</th>
                {comparedProperties.map((p) => (
                  <th key={p._id} className="p-4 font-bold text-slate-800">
                    {p.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr>
                <td className="p-4 font-medium text-slate-500">Preview</td>
                {comparedProperties.map((p) => (
                  <td key={p._id} className="p-4">
                    <img src={p.imageUrl} alt={p.title} className="w-40 h-24 object-cover rounded-lg" />
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500">Price</td>
                {comparedProperties.map((p) => (
                  <td key={p._id} className="p-4 font-bold text-indigo-600 text-base">
                    ₹{p.price.toLocaleString()} {p.purpose === 'Rent' ? '/mo' : ''}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500">Price / sq.ft</td>
                {comparedProperties.map((p) => (
                  <td key={p._id} className="p-4 font-semibold">
                    ₹{Math.round(p.price / p.areaSqft).toLocaleString()} / sq.ft
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500">Purpose & Type</td>
                {comparedProperties.map((p) => (
                  <td key={p._id} className="p-4">
                    For {p.purpose} • {p.type}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500">Configuration</td>
                {comparedProperties.map((p) => (
                  <td key={p._id} className="p-4">{p.bhk} BHK</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500">Super Area</td>
                {comparedProperties.map((p) => (
                  <td key={p._id} className="p-4">{p.areaSqft} sq.ft</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-500">Location</td>
                {comparedProperties.map((p) => (
                  <td key={p._id} className="p-4">{p.locality}, {p.city}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {loading ? (
        <p>Loading favorites...</p>
      ) : favorites.length === 0 ? (
        <div className="bg-white p-12 rounded-xl border text-center text-slate-500">
          You haven't saved any properties yet. Click the heart icon on any listing to save it here.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((prop) => (
            <div key={prop._id} className="space-y-2">
              <label className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border text-sm font-medium cursor-pointer hover:bg-indigo-50">
                <input
                  type="checkbox"
                  checked={selectedIds.includes(prop._id)}
                  onChange={() => toggleCompare(prop._id)}
                  className="accent-indigo-600 w-4 h-4"
                />
                <span>Select to Compare</span>
              </label>
              <PropertyCard property={prop} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}