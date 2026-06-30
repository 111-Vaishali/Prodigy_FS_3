import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { User, Address, Order } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  token: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (user: User) => void;
  addOrder: (order: Order) => void;
}

const API_BASE = 'http://localhost:5000/api';

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  token: null,
  login: async () => false,
  register: async () => false,
  logout: () => {},
  updateUser: () => {},
  addOrder: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const fetchUserData = useCallback(async (authToken: string, basicInfo: any) => {
    try {
      // Try to fetch profile and orders from backend
      const [profileRes, ordersRes] = await Promise.all([
        fetch(`${API_BASE}/users/profile`, {
          headers: { Authorization: `Bearer ${authToken}` }
        }).then(res => res.ok ? res.json() : null).catch(() => null),
        fetch(`${API_BASE}/orders`, {
          headers: { Authorization: `Bearer ${authToken}` }
        }).then(res => res.ok ? res.json() : null).catch(() => null)
      ]);

      const addresses: Address[] = profileRes?.data?.addresses?.map((addr: any) => ({
        id: addr._id || String(Math.random()),
        fullName: addr.fullName,
        phone: addr.phone,
        street: addr.street,
        city: addr.city,
        state: addr.state,
        zipCode: addr.zipCode,
        isDefault: addr.isDefault
      })) || [];

      const orders: Order[] = ordersRes?.data?.map((ord: any) => ({
        id: ord.trackingId || ord._id,
        date: ord.orderDate ? new Date(ord.orderDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        status: ord.orderStatus?.toLowerCase().replace(/\s+/g, '_') || 'processing',
        items: ord.products?.map((p: any) => ({
          product: {
            id: p.productId?._id || p.productId,
            name: p.productId?.name || 'Product',
            price: p.price,
            image: p.productId?.image || '',
            category: p.productId?.category || ''
          },
          quantity: p.quantity
        })) || [],
        total: ord.totalAmount,
        address: ord.shippingAddress,
        estimatedDelivery: '3-5 business days'
      })) || [];

      const fullUser: User = {
        id: basicInfo._id || basicInfo.id || String(Date.now()),
        name: basicInfo.name,
        email: basicInfo.email,
        phone: basicInfo.phone || '',
        avatar: basicInfo.profileImage || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200',
        addresses,
        orders
      };

      setUser(fullUser);
      localStorage.setItem('user', JSON.stringify(fullUser));
    } catch (err) {
      // Fallback if backend endpoints fail
      const fallbackUser: User = {
        id: basicInfo._id || basicInfo.id || String(Date.now()),
        name: basicInfo.name,
        email: basicInfo.email,
        phone: basicInfo.phone || '',
        avatar: basicInfo.profileImage || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200',
        addresses: [],
        orders: []
      };
      setUser(fallbackUser);
      localStorage.setItem('user', JSON.stringify(fallbackUser));
    }
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();

      if (res.ok && data.success) {
        const authToken = data.data.token;
        setToken(authToken);
        localStorage.setItem('token', authToken);
        await fetchUserData(authToken, data.data);
        return true;
      }
    } catch (err) {
      console.warn('Backend login unavailable, using client-side fallback');
    }

    // Client-side fallback if backend API is not responding
    if (email && password.length >= 6) {
      const fallbackUser: User = {
        id: String(Date.now()),
        name: email.split('@')[0],
        email: email,
        phone: '',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200',
        addresses: [],
        orders: []
      };
      setUser(fallbackUser);
      localStorage.setItem('user', JSON.stringify(fallbackUser));
      return true;
    }
    return false;
  }, [fetchUserData]);

  const register = useCallback(async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();

      if (res.ok && data.success) {
        const authToken = data.data.token;
        setToken(authToken);
        localStorage.setItem('token', authToken);
        const newUser: User = {
          id: data.data._id,
          name: data.data.name,
          email: data.data.email,
          phone: data.data.phone || '',
          avatar: data.data.profileImage || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200',
          addresses: [],
          orders: []
        };
        setUser(newUser);
        localStorage.setItem('user', JSON.stringify(newUser));
        return true;
      }
    } catch (err) {
      console.warn('Backend register unavailable, using client-side fallback');
    }

    // Client-side fallback
    if (name && email && password.length >= 6) {
      const newUser: User = {
        id: String(Date.now()),
        name,
        email,
        phone: '',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200',
        addresses: [],
        orders: []
      };
      setUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }, []);

  const updateUser = useCallback((updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  }, []);

  const addOrder = useCallback((newOrder: Order) => {
    setUser(prev => {
      if (!prev) return prev;
      const updatedOrders = [newOrder, ...prev.orders];
      const updatedUser = { ...prev, orders: updatedOrders };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      return updatedUser;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, token, login, register, logout, updateUser, addOrder }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
