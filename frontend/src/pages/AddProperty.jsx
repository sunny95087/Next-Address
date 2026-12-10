import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, MapPin, BedDouble, Maximize } from 'lucide-react';
import toast from 'react-hot-toast';
import API from '../api';

export default function AddProperty() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    purpose: 'Sale',
    type: 'Apartment',
    city: '',
    locality: '',
    bhk: 2,
    areaSqft: '',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await API.post('/properties', {
        ...form,
        price: Number(form.price),
        bhk: Number(form.bhk),
        areaSqft: Number(form.areaSqft)
      });
      toast.success('Property submitted & auto-pinned on map! Pending admin approval.');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error creating property');
    } finally {
      setSubmitting(false);
    }
  };

  const previewPrice = Number(form.price) || 0;
  const previewArea = Number(form.areaSqft) || 1000;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">List a New Property</h1>
        <p className="text-sm text-slate-500 mt-1">
          Enter your address—our backend automatically pins the exact location on the map.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Property Title</label>
              <input
                type="text"
                name="title"
                required
                placeholder="e.g. Spacious 3BHK Apartment in Green Valley"
                value={form.title}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Purpose</label>
                <select
                  name="purpose"
                  value={form.purpose}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none"
                >
                  <option value="Sale">Sale</option>
                  <option value="Rent">Rent</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Property Type</label>
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none"
                >
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Plot">Plot</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
                <input
                  type="text"
                  name="city"
                  required
                  placeholder="e.g. Roorkee"
                  value={form.city}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Locality</label>
                <input
                  type="text"
                  name="locality"
                  required
                  placeholder="e.g. Civil Lines"
                  value={form.locality}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  required
                  placeholder="5000000"
                  value={form.price}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">BHK</label>
                <input
                  type="number"
                  name="bhk"
                  required
                  value={form.bhk}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Area (sq.ft)</label>
                <input
                  type="number"
                  name="areaSqft"
                  required
                  placeholder="1450"
                  value={form.areaSqft}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Cover Image URL</label>
              <input
                type="url"
                name="imageUrl"
                value={form.imageUrl}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
              <textarea
                rows="4"
                name="description"
                required
                placeholder="Highlight amenities, nearby landmarks, furnishing status..."
                value={form.description}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-3 rounded-xl font-bold text-sm hover:opacity-95 shadow-lg shadow-indigo-200 transition disabled:opacity-60"
            >
              {submitting ? 'Geocoding & Publishing...' : 'Publish Property Listing'}
            </button>
          </form>
        </div>

        {/* Live Card Preview */}
        <div className="sticky top-24 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <Eye className="w-4 h-4 text-indigo-600" /> Live Listing Preview
          </p>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-md">
            <div className="relative h-52 bg-slate-100">
              <img
                src={form.imageUrl || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'}
                alt="Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              <span
                className={`absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full text-white ${
                  form.purpose === 'Sale' ? 'bg-emerald-500' : 'bg-indigo-600'
                }`}
              >
                For {form.purpose}
              </span>
              <div className="absolute bottom-3 left-3 text-white">
                <p className="font-extrabold text-xl">
                  ₹{previewPrice.toLocaleString()}
                  {form.purpose === 'Rent' && <span className="text-xs font-normal"> /mo</span>}
                </p>
              </div>
            </div>

            <div className="p-5 space-y-2">
              <div className="flex justify-between text-xs font-semibold text-indigo-600">
                <span>{form.type.toUpperCase()}</span>
                <span className="text-slate-400 font-normal">
                  ₹{Math.round(previewPrice / previewArea).toLocaleString()}/sq.ft
                </span>
              </div>
              <h3 className="font-bold text-lg text-slate-900 line-clamp-1">
                {form.title || 'Your Property Title Appears Here'}
              </h3>
              <p className="text-slate-500 text-sm flex items-center gap-1">
                <MapPin className="w-4 h-4 text-slate-400" />
                {form.locality || 'Locality'}, {form.city || 'City'}
              </p>

              <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span className="flex items-center gap-1 bg-slate-50 px-2.5 py-1.5 rounded-lg">
                  <BedDouble className="w-4 h-4 text-indigo-500" /> {form.bhk || 0} BHK
                </span>
                <span className="flex items-center gap-1 bg-slate-50 px-2.5 py-1.5 rounded-lg">
                  <Maximize className="w-4 h-4 text-emerald-500" /> {form.areaSqft || 0} sq.ft
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}