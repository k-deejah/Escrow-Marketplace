import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Package, ShieldCheck, TrendingUp, Star, ArrowRight,
  Plus, Bell, Clock, CheckCircle, AlertCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/product/ProductCard';
import { mockTransactions, mockProducts, mockNotifications } from '../data/mockData';
import { formatCurrency, formatRelativeTime, getStatusColor, getStatusLabel } from '../utils/cn';

export default function DashboardPage() {
  const { currentUser, isAuthenticated } = useApp();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    navigate('/login', { state: { from: '/dashboard' } });
    return null;
  }

  const recentTransactions = mockTransactions.slice(0, 3);
  const recentNotifications = mockNotifications.slice(0, 4);
  const myListings = mockProducts.slice(0, 3);

  const stats = [
    { label: 'Active Listings', value: '3', icon: Package, color: 'bg-blue-50 text-blue-600' },
    { label: 'In Escrow', value: '1', icon: ShieldCheck, color: 'bg-orange-50 text-orange-600' },
    { label: 'Completed', value: '28', icon: CheckCircle, color: 'bg-green-50 text-green-600' },
    { label: 'Avg Rating', value: currentUser?.rating?.toFixed(1) ?? '—', icon: Star, color: 'bg-yellow-50 text-yellow-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar src={currentUser?.avatar} name={currentUser?.name} size="lg" />
              <div>
                <h1 className="text-xl font-black text-gray-900">
                  Welcome back, {currentUser?.name?.split(' ')[0]}! 👋
                </h1>
                <p className="text-sm text-gray-500 mt-0.5">
                  {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
            <Link to="/sell">
              <Button leftIcon={<Plus size={16} />}>New Listing</Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-card">
              <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center mb-3`}>
                <s.icon size={18} />
              </div>
              <p className="text-2xl font-black text-gray-900">{s.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Transactions */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-card overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="font-bold text-gray-900">Recent Transactions</h2>
              <Link to="/dashboard/transactions" className="text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                View all <ArrowRight size={14} />
              </Link>
            </div>
            <div className="divide-y divide-gray-50">
              {recentTransactions.map(tx => (
                <div key={tx.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                    <img src={tx.product.images[0]} alt={tx.product.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm line-clamp-1">{tx.product.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <p className="text-xs text-gray-400">{formatRelativeTime(tx.createdAt)}</p>
                      <span className="text-gray-200">·</span>
                      <p className="text-xs text-gray-400">
                        {tx.buyer.id === 'current' ? `Seller: ${tx.seller.name}` : `Buyer: ${tx.buyer.name}`}
                      </p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-bold text-gray-900 text-sm">{formatCurrency(tx.amount)}</p>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full mt-1 inline-block ${getStatusColor(tx.status)}`}>
                      {getStatusLabel(tx.status)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-2xl shadow-card overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="font-bold text-gray-900">Notifications</h2>
              <Link to="/dashboard/notifications" className="text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                All <ArrowRight size={14} />
              </Link>
            </div>
            <div className="divide-y divide-gray-50">
              {recentNotifications.map(n => (
                <Link key={n.id} to={n.link ?? '#'} className="flex items-start gap-3 p-4 hover:bg-gray-50 transition-colors block">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    n.type === 'transaction' ? 'bg-primary/10' :
                    n.type === 'message' ? 'bg-blue-100' :
                    n.type === 'system' ? 'bg-green-100' : 'bg-purple-100'
                  }`}>
                    {n.type === 'transaction' ? <ShieldCheck size={14} className="text-primary" /> :
                     n.type === 'message' ? <Bell size={14} className="text-blue-500" /> :
                     n.type === 'system' ? <CheckCircle size={14} className="text-green-500" /> :
                     <TrendingUp size={14} className="text-purple-500" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-semibold ${n.read ? 'text-gray-600' : 'text-gray-900'}`}>{n.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5 line-clamp-2">{n.message}</p>
                    <p className="text-[10px] text-gray-300 mt-1">{formatRelativeTime(n.createdAt)}</p>
                  </div>
                  {!n.read && <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-1.5" />}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* My Listings */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-gray-900 text-lg">My Active Listings</h2>
            <div className="flex gap-2">
              <Link to="/dashboard/listings">
                <Button variant="outline" size="sm">Manage All</Button>
              </Link>
              <Link to="/sell">
                <Button size="sm" leftIcon={<Plus size={14} />}>Add New</Button>
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {myListings.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
