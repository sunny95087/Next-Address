import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Trash2, Handshake } from 'lucide-react';
import toast from 'react-hot-toast';
import API from '../api';

export default function AdminPanel() {
  const [stats, setStats] = useState({});
  const [properties, setProperties] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [users, setUsers] = useState([]);
  const [confirmUserId, setConfirmUserId] = useState(null);

  const loadAdminData = async () => {
    try {
      const [statRes, propRes, inqRes, userRes] = await Promise.all([
        API.get('/admin/stats'),
        API.get('/admin/properties'),
        API.get('/admin/inquiries'),
        API.get('/admin/users')
      ]);
      setStats(statRes.data);
      setProperties(propRes.data);
      setInquiries(inqRes.data);
      setUsers(userRes.data);
    } catch (err) {
      toast.error('Failed to load admin panel data');
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const updatePropertyStatus = async (id, status, buyerId = null) => {
    try {
      await API.patch(`/admin/properties/${id}/status`, { status, buyerId });
      if (status === 'sold') {
        toast.success('Deal marked as closed!');
      } else {
        toast.success(`Listing ${status}!`);
      }
      loadAdminData();
    } catch (err) {
      toast.error('Failed to update property status');
    }
  };

  const deleteUser = async (id) => {
    try {
      await API.delete(`/admin/users/${id}`);
      setConfirmUserId(null);
      toast.success('User account deleted');
      loadAdminData();
    } catch (err) {
      toast.error('Failed to delete user');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <h1 className="text-3xl font-extrabold text-slate-900">Admin Control & Activity Panel</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <p className="text-sm text-slate-500">Total Users</p>
          <p className="text-2xl font-extrabold mt-1">{stats.totalUsers || 0}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <p className="text-sm text-slate-500">Total Properties</p>
          <p className="text-2xl font-extrabold mt-1">{stats.totalProperties || 0}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <p className="text-sm text-amber-600 font-medium">Pending Approval</p>
          <p className="text-2xl font-extrabold mt-1">{stats.pendingProperties || 0}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <p className="text-sm text-indigo-600 font-medium">Active Inquiries</p>
          <p className="text-2xl font-extrabold mt-1">{stats.totalInquiries || 0}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <p className="text-sm text-emerald-600 font-medium">Sold / Rented</p>
          <p className="text-2xl font-extrabold mt-1">{stats.soldProperties || 0}</p>
        </div>
      </div>

      {/* 1. Property Listings & Who Listed Them */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-x-auto">
        <div className="p-4 border-b font-bold text-lg">
          1. All Property Listings (Who Listed & Deal Status)
        </div>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="p-4">Property Details</th>
              <th className="p-4">Listed By (Owner)</th>
              <th className="p-4">Buyer / Tenant</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {properties.map((p) => (
              <tr key={p._id} className="border-b hover:bg-slate-50/60">
                <td className="p-4">
                  <p className="font-semibold">{p.title}</p>
                  <p className="text-xs text-slate-500">
                    {p.city} • For {p.purpose} • ₹{p.price.toLocaleString()}
                  </p>
                </td>
                <td className="p-4">
                  <p className="font-medium">{p.owner?.name || 'Unknown'}</p>
                  <p className="text-xs text-slate-500">{p.owner?.phone} | {p.owner?.email}</p>
                </td>
                <td className="p-4">
                  {p.buyer ? (
                    <div>
                      <p className="font-medium text-emerald-700">{p.buyer.name}</p>
                      <p className="text-xs text-slate-500">{p.buyer.phone}</p>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400">Open / Not Closed</span>
                  )}
                </td>
                <td className="p-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${
                      p.status === 'approved'
                        ? 'bg-emerald-100 text-emerald-700'
                        : p.status === 'sold'
                        ? 'bg-indigo-100 text-indigo-700'
                        : p.status === 'rejected'
                        ? 'bg-rose-100 text-rose-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="p-4 flex flex-wrap gap-2">
                  <button
                    onClick={() => updatePropertyStatus(p._id, 'approved')}
                    className="flex items-center gap-1 bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-lg hover:bg-emerald-200 font-medium"
                  >
                    <CheckCircle className="w-4 h-4" /> Approve
                  </button>
                  <button
                    onClick={() => updatePropertyStatus(p._id, 'rejected')}
                    className="flex items-center gap-1 bg-rose-100 text-rose-700 px-2.5 py-1 rounded-lg hover:bg-rose-200 font-medium"
                  >
                    <XCircle className="w-4 h-4" /> Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 2. Who Is Buying / Renting (All Buyer Inquiries) */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-x-auto">
        <div className="p-4 border-b font-bold text-lg">
          2. Buyer & Renter Activity (Who Contacted Whom)
        </div>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="p-4">Buyer / Renter</th>
              <th className="p-4">Interested In Property</th>
              <th className="p-4">Property Owner</th>
              <th className="p-4">Message & Date</th>
              <th className="p-4">Deal Action</th>
            </tr>
          </thead>
          <tbody>
            {inquiries.map((inq) => (
              <tr key={inq._id} className="border-b hover:bg-slate-50/60">
                <td className="p-4">
                  <p className="font-semibold text-indigo-700">{inq.senderName}</p>
                  <p className="text-xs text-slate-500">
                    {inq.senderPhone} | {inq.sender?.email}
                  </p>
                </td>
                <td className="p-4">
                  <p className="font-medium">{inq.property?.title || 'Deleted Property'}</p>
                  <p className="text-xs text-slate-500">
                    {inq.property?.city} • For {inq.property?.purpose}
                  </p>
                </td>
                <td className="p-4">
                  <p className="font-medium">{inq.owner?.name}</p>
                  <p className="text-xs text-slate-500">{inq.owner?.phone}</p>
                </td>
                <td className="p-4 max-w-xs">
                  <p className="text-slate-700 line-clamp-2">{inq.message}</p>
                  <p className="text-xs text-slate-400 mt-1">
                    {new Date(inq.createdAt).toLocaleDateString()}
                  </p>
                </td>
                <td className="p-4">
                  {inq.property && inq.property.status !== 'sold' ? (
                    <button
                      onClick={() =>
                        updatePropertyStatus(inq.property._id, 'sold', inq.sender?._id)
                      }
                      className="flex items-center gap-1 bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-lg hover:bg-indigo-200 text-xs font-semibold"
                    >
                      <Handshake className="w-4 h-4" /> Mark {inq.property.purpose === 'Rent' ? 'Rented' : 'Sold'} to Buyer
                    </button>
                  ) : (
                    <span className="text-xs font-semibold text-emerald-600">Deal Closed</span>
                  )}
                </td>
              </tr>
            ))}
            {inquiries.length === 0 && (
              <tr>
                <td colSpan="5" className="p-6 text-center text-slate-500">
                  No buyer or renter inquiries yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 3. Registered Users Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-x-auto">
        <div className="p-4 border-b font-bold text-lg">3. Registered Users</div>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Role</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-b hover:bg-slate-50/60">
                <td className="p-4 font-medium">{u.name}</td>
                <td className="p-4">{u.email}</td>
                <td className="p-4">{u.phone}</td>
                <td className="p-4 uppercase text-xs font-semibold">{u.role}</td>
                <td className="p-4">
                  {u.role !== 'admin' && (
                    confirmUserId === u._id ? (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => deleteUser(u._id)}
                          className="bg-rose-600 text-white text-xs font-semibold px-2.5 py-1 rounded-lg hover:bg-rose-700"
                        >
                          Confirm
                        </button>
                        <button
                          onClick={() => setConfirmUserId(null)}
                          className="text-xs text-slate-500 hover:text-slate-800"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setConfirmUserId(u._id)}
                        className="text-rose-600 hover:text-rose-800 p-1 rounded hover:bg-rose-50"
                        title="Delete User"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}