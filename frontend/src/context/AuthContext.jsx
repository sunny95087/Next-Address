import React, { createContext, useState, useContext } from 'react';
import toast from 'react-hot-toast';
import API from '../api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('userInfo');
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (email, password) => {
    const { data } = await API.post('/auth/login', { email, password });
    setUser(data);
    localStorage.setItem('userInfo', JSON.stringify(data));
    toast.success(`Welcome back, ${data.name}!`);
    return data;
  };

  const register = async (formData) => {
    const { data } = await API.post('/auth/register', formData);
    setUser(data);
    localStorage.setItem('userInfo', JSON.stringify(data));
    toast.success('Account created successfully!');
    return data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('userInfo');
    toast('Logged out successfully', { icon: '👋' });
  };

  const toggleFavorite = async (propertyId) => {
    if (!user) {
      toast.error('Please sign in to save properties.');
      return;
    }
    try {
      const wasFav = user.favorites?.includes(propertyId);
      const { data } = await API.post(`/favorites/toggle/${propertyId}`);
      const updatedUser = { ...user, favorites: data.favorites };
      setUser(updatedUser);
      localStorage.setItem('userInfo', JSON.stringify(updatedUser));
      toast.success(wasFav ? 'Removed from saved homes' : 'Saved to your favorites!');
    } catch (err) {
      toast.error('Could not update favorites');
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, toggleFavorite }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);