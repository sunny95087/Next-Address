import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  BedDouble,
  Maximize,
  User,
  Phone,
  Mail,
  Send,
  Heart,
  Calendar,
  Calculator,
  ArrowLeft
} from 'lucide-react';
import toast from 'react-hot-toast';
import API from '../api';
import { useAuth } from '../context/AuthContext';

export default function PropertyDetails() {
  const { id } = useParams();
  const { user, toggleFavorite } = useAuth();
  const [property, setProperty] = useState(null);
  const [message, setMessage] = useState('Hi, I am interested in this property. Please share more details.');
  const [phone, setPhone] = useState(user?.phone || '');
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('11:00 AM');
  const [sent, setSent] = useState(false);

  // Interactive EMI Calculator States
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  useEffect(() => {
    API.get(`/properties/${id}`)
      .then(({ data }) => setProperty(data))
      .catch(() => toast.error('Property not found'));
  }, [id]);

  const handleInquiry = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please sign in to contact the property owner.');
      return;
    }
    try {
      await API.post('/inquiries', {
        propertyId: property._id,
        senderName: user.name,
        senderPhone: phone,
        message,
        visitDate,
        visitTime: visitDate ? visitTime : ''
      });
      setSent(true);
      toast.success(visitDate ? 'Visit scheduled & inquiry sent!' : 'Inquiry sent to owner!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send inquiry');
    }
  };

  if (!property) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center text-slate-500">
        Loading property details...
      </div>
    );
  }

  const isFav = user?.favorites?.includes(property._id);

  // EMI Calculation
  const downPaymentAmount = Math.round((property.price * downPaymentPct) / 100);
  const principal = property.price - downPaymentAmount;
  const monthlyRate = interestRate / 12 / 100;
  const totalMonths = tenureYears * 12;
  const emi =
    monthlyRate > 0
      ? Math.round(
          (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
            (Math.pow(1 + monthlyRate, totalMonths) - 1)
        )
      : Math.round(principal / totalMonths);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-indigo-600 mb-5 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Listings
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Property Info & EMI Calculator */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative rounded-3xl overflow-hidden shadow-md bg-slate-200">
            <img
              src={property.imageUrl}
              alt={property.title}
              className="w-full h-[420px] object-cover"
            />
            <span
              className={`absolute top-4 left-4 text-xs font-bold px-3.5 py-1.5 rounded-full text-white shadow ${
                property.purpose === 'Sale' ? 'bg-emerald-500' : 'bg-indigo-600'
              }`}
            >
              For {property.purpose} • {property.type}
            </span>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
            <div className="flex justify-between items-start gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{property.title}</h1>
                <p className="text-slate-500 flex items-center gap-1.5 mt-1.5 text-sm">
                  <MapPin className="w-4 h-4 text-indigo-500" /> {property.locality}, {property.city}
                </p>
              </div>
              <button
                onClick={() => toggleFavorite(property._id)}
                className="p-3 border border-slate-200 rounded-full hover:bg-rose-50 hover:border-rose-200 transition"
                title="Save Property"
              >
                <Heart className={`w-5 h-5 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-slate-600'}`} />
              </button>
            </div>

            <div className="flex flex-wrap items-baseline gap-3 mt-4">
              <span className="text-3xl sm:text-4xl font-extrabold text-indigo-600">
                ₹{property.price.toLocaleString()}
              </span>
              {property.purpose === 'Rent' ? (
                <span className="text-sm font-medium text-slate-500">/ month</span>
              ) : (
                <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
                  ₹{Math.round(property.price / property.areaSqft).toLocaleString()} / sq.ft
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4 my-6 p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
              <div>
                <p className="text-xs text-slate-500">Configuration</p>
                <p className="font-bold text-slate-800 flex items-center justify-center gap-1.5 mt-1">
                  <BedDouble className="w-4 h-4 text-indigo-600" /> {property.bhk > 0 ? `${property.bhk} BHK` : property.type}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Super Area</p>
                <p className="font-bold text-slate-800 flex items-center justify-center gap-1.5 mt-1">
                  <Maximize className="w-4 h-4 text-emerald-600" /> {property.areaSqft} sq.ft
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Category</p>
                <p className="font-bold text-slate-800 mt-1">{property.type}</p>
              </div>
            </div>

            <h3 className="font-bold text-lg text-slate-900 mb-2">About this Property</h3>
            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">{property.description}</p>
          </div>

          {/* Interactive EMI Calculator (Shown for Sale Properties) */}
          {property.purpose === 'Sale' && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-indigo-600" /> Home Loan EMI Estimator
                </h3>
                <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">
                  Interactive
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-slate-600">Down Payment ({downPaymentPct}%)</span>
                      <span className="text-slate-900">₹{downPaymentAmount.toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="80"
                      step="5"
                      value={downPaymentPct}
                      onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-slate-600">Interest Rate (p.a.)</span>
                      <span className="text-slate-900">{interestRate}%</span>
                    </div>
                    <input
                      type="range"
                      min="6.5"
                      max="14"
                      step="0.25"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-slate-600">Loan Tenure</span>
                      <span className="text-slate-900">{tenureYears} Years</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="30"
                      step="1"
                      value={tenureYears}
                      onChange={(e) => setTenureYears(Number(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-6 rounded-2xl text-center space-y-2">
                  <p className="text-xs uppercase tracking-wider text-indigo-300 font-semibold">
                    Estimated Monthly EMI
                  </p>
                  <p className="text-3xl font-extrabold text-white">
                    ₹{emi.toLocaleString()}
                    <span className="text-xs font-normal text-slate-300"> /mo</span>
                  </p>
                  <div className="pt-3 border-t border-white/10 flex justify-between text-xs text-slate-300">
                    <span>Loan Amount:</span>
                    <span className="font-semibold text-white">₹{principal.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Contact Owner & Schedule Visit Form */}
        <div>
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm sticky top-24">
            <h3 className="text-lg font-extrabold text-slate-900 mb-4">Contact Owner & Book Visit</h3>

            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 mb-4 space-y-1.5 text-sm">
              <p className="font-bold text-slate-900 flex items-center gap-2">
                <User className="w-4 h-4 text-indigo-600" /> {property.owner?.name}
              </p>
              <p className="text-slate-600 text-xs flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-indigo-600" /> {property.owner?.phone}
              </p>
              <p className="text-slate-600 text-xs flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-indigo-600" /> {property.owner?.email}
              </p>
            </div>

            {sent ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl text-sm font-medium">
                {visitDate
                  ? `Visit requested for ${visitDate} at ${visitTime}! Track owner confirmation in your Dashboard.`
                  : 'Inquiry sent! The owner will contact you soon.'}
              </div>
            ) : (
              <form onSubmit={handleInquiry} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Phone Number</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter contact number"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>

                {/* Optional Visit Scheduler */}
                <div className="p-3.5 bg-indigo-50/70 rounded-2xl border border-indigo-100 space-y-2">
                  <label className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-indigo-600" /> Schedule a Tour (Optional)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      value={visitDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="border border-slate-200 rounded-lg px-2 py-1.5 text-xs bg-white outline-none"
                    />
                    <select
                      value={visitTime}
                      onChange={(e) => setVisitTime(e.target.value)}
                      disabled={!visitDate}
                      className="border border-slate-200 rounded-lg px-2 py-1.5 text-xs bg-white outline-none disabled:opacity-50"
                    >
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="02:00 PM">02:00 PM</option>
                      <option value="04:30 PM">04:30 PM</option>
                      <option value="06:00 PM">06:00 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Message</label>
                  <textarea
                    rows="3"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:opacity-95 shadow-md shadow-indigo-200 transition"
                >
                  <Send className="w-4 h-4" /> {visitDate ? 'Request Visit & Send' : 'Send Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}