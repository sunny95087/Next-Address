import React, { useState, useEffect } from 'react';
import { Trash2, Calendar, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import API from '../api';

export default function Dashboard() {
  const [myProperties, setMyProperties] = useState([]);
  const [receivedInquiries, setReceivedInquiries] = useState([]);
  const [sentInquiries, setSentInquiries] = useState([]);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const fetchData = async () => {
    try {
      const [propRes, recRes, sentRes] = await Promise.all([
        API.get('/properties/my-listings'),
        API.get('/inquiries/received'),
        API.get('/inquiries/sent')
      ]);
      setMyProperties(propRes.data);
      setReceivedInquiries(recRes.data);
      setSentInquiries(sentRes.data);
    } catch (err) {
      toast.error('Failed to load dashboard data');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Step 1: Replaces window.confirm() + shows toast on delete
  const handleDelete = async (id) => {
    try {
      await API.delete(`/properties/${id}`);
      setConfirmDeleteId(null);
      toast.success('Property listing deleted');
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete property');
    }
  };

  // Step 2: Shows toast when owner confirms or declines a visit
  const handleVisitAction = async (inquiryId, visitStatus) => {
    try {
      await API.patch(`/inquiries/${inquiryId}/visit`, { visitStatus });
      toast.success(`Visit ${visitStatus.toLowerCase()}!`);
      fetchData();
    } catch (err) {
      toast.error('Could not update visit status');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-10">
      {/* 1. My Posted Properties */}
      <div>
        <h2 className="text-2xl font-bold mb-4">My Listed Properties ({myProperties.length})</h2>
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="p-4">Title</th>
                <th className="p-4">City</th>
                <th className="p-4">Price</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {myProperties.map((p) => (
                <tr key={p._id} className="border-b hover:bg-slate-50/60">
                  <td className="p-4 font-medium">{p.title}</td>
                  <td className="p-4">{p.city}</td>
                  <td className="p-4">₹{p.price.toLocaleString()}</td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        p.status === 'approved'
                          ? 'bg-emerald-100 text-emerald-700'
                          : p.status === 'rejected'
                          ? 'bg-rose-100 text-rose-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {p.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4">
                    {confirmDeleteId === p._id ? (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleDelete(p._id)}
                          className="bg-rose-600 text-white text-xs font-semibold px-2.5 py-1 rounded-lg hover:bg-rose-700"
                        >
                          Confirm
                        </button>
                        <button
                          onClick={() => setConfirmDeleteId(null)}
                          className="text-xs text-slate-500 hover:text-slate-800"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setConfirmDeleteId(p._id)}
                        className="text-rose-600 hover:text-rose-800 p-1 rounded hover:bg-rose-50"
                        title="Delete Listing"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {myProperties.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-6 text-center text-slate-500">
                    No properties listed yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Received Inquiries & Visit Requests (For Owner) */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Buyer Inquiries & Visit Requests ({receivedInquiries.length})</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {receivedInquiries.map((inq) => (
            <div key={inq._id} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-indigo-600 font-semibold">Property: {inq.property?.title}</p>
                  <p className="font-bold mt-0.5">{inq.senderName} • {inq.senderPhone}</p>
                </div>
                {inq.visitDate && (
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      inq.visitStatus === 'Confirmed'
                        ? 'bg-emerald-100 text-emerald-700'
                        : inq.visitStatus === 'Declined'
                        ? 'bg-rose-100 text-rose-700'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    Visit: {inq.visitStatus}
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-xl">{inq.message}</p>

              {inq.visitDate && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t text-xs">
                  <span className="font-semibold text-slate-700 flex items-center gap-1">
                    <Calendar className="w-4 h-4 text-indigo-600" />
                    Requested Visit: {inq.visitDate} at {inq.visitTime}
                  </span>
                  {inq.visitStatus === 'Requested' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleVisitAction(inq._id, 'Confirmed')}
                        className="flex items-center gap-1 bg-emerald-600 text-white px-2.5 py-1 rounded-lg hover:bg-emerald-700"
                      >
                        <CheckCircle className="w-3.5 h-3.5" /> Confirm
                      </button>
                      <button
                        onClick={() => handleVisitAction(inq._id, 'Declined')}
                        className="flex items-center gap-1 bg-rose-100 text-rose-700 px-2.5 py-1 rounded-lg hover:bg-rose-200"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Decline
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
          {receivedInquiries.length === 0 && <p className="text-slate-500">No buyer inquiries yet.</p>}
        </div>
      </div>

      {/* 3. My Sent Inquiries & Scheduled Visits (For Buyer) */}
      <div>
        <h2 className="text-2xl font-bold mb-4">My Sent Inquiries & Scheduled Visits ({sentInquiries.length})</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sentInquiries.map((inq) => (
            <div key={inq._id} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-2">
              <div className="flex justify-between items-start">
                <p className="font-bold text-slate-800">{inq.property?.title}</p>
                {inq.visitDate && (
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      inq.visitStatus === 'Confirmed'
                        ? 'bg-emerald-100 text-emerald-700'
                        : inq.visitStatus === 'Declined'
                        ? 'bg-rose-100 text-rose-700'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {inq.visitStatus}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">
                Owner: {inq.owner?.name} ({inq.owner?.phone})
              </p>
              {inq.visitDate && (
                <p className="text-xs font-semibold text-indigo-700 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> Scheduled Tour: {inq.visitDate} at {inq.visitTime}
                </p>
              )}
              <p className="text-sm text-slate-600 bg-slate-50 p-2.5 rounded-xl">{inq.message}</p>
            </div>
          ))}
          {sentInquiries.length === 0 && <p className="text-slate-500">You haven't sent any inquiries yet.</p>}
        </div>
      </div>
    </div>
  );
}