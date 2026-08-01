import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Search, Filter, ArrowRight } from 'lucide-react';
import { mockTransactions } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { formatCurrency, formatDate, getStatusColor, getStatusLabel, cn } from '../utils/cn';
import type { Transaction, TransactionStatus } from '../types';

const STATUS_FILTERS: { label: string; value: TransactionStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'In Escrow', value: 'in_escrow' },
  { label: 'Pending', value: 'pending' },
  { label: 'Shipped', value: 'shipped' },
  { label: 'Completed', value: 'completed' },
  { label: 'Disputed', value: 'disputed' },
];

export default function TransactionsPage() {
  const { isAuthenticated } = useApp();
  const [statusFilter, setStatusFilter] = useState<TransactionStatus | 'all'>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Transaction | null>(null);

  const filtered = mockTransactions.filter(tx => {
    if (statusFilter !== 'all' && tx.status !== statusFilter) return false;
    if (search && !tx.product.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShieldCheck size={40} className="text-primary mx-auto mb-3" />
          <h2 className="font-bold text-gray-900 mb-2">Sign in to view transactions</h2>
          <Link to="/login"><Button>Sign In</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-black text-gray-900">Transaction History</h1>
          <p className="text-sm text-gray-500 mt-1">{filtered.length} transactions</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search transactions…"
              className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {STATUS_FILTERS.map(f => (
              <button
                key={f.value}
                onClick={() => setStatusFilter(f.value)}
                className={cn(
                  'flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all',
                  statusFilter === f.value ? 'bg-primary text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-primary'
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-4xl mb-3">📋</div>
              <h3 className="font-semibold text-gray-900">No transactions found</h3>
              <p className="text-sm text-gray-500 mt-1">Try adjusting your filters.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {filtered.map(tx => (
                <div
                  key={tx.id}
                  className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => setSelected(tx)}
                >
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                    <img src={tx.product.images[0]} alt={tx.product.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm line-clamp-1">{tx.product.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {tx.buyer.id === 'current' ? `From: ${tx.seller.name}` : `To: ${tx.buyer.name}`} · {formatDate(tx.createdAt)}
                    </p>
                    {tx.trackingNumber && (
                      <p className="text-xs text-primary mt-0.5 font-medium">📦 {tx.trackingNumber}</p>
                    )}
                  </div>
                  <div className="text-right flex-shrink-0 hidden sm:block">
                    <p className="font-bold text-gray-900">{formatCurrency(tx.amount)}</p>
                    <p className="text-xs text-gray-400 mt-0.5">Fee: {formatCurrency(tx.escrowFee)}</p>
                  </div>
                  <div className="flex-shrink-0">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusColor(tx.status)}`}>
                      {getStatusLabel(tx.status)}
                    </span>
                  </div>
                  <ArrowRight size={16} className="text-gray-300 flex-shrink-0" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Transaction Details" size="lg">
        {selected && (
          <div className="p-6 space-y-5">
            <div className="flex gap-4 p-4 bg-gray-50 rounded-xl">
              <img src={selected.product.images[0]} alt={selected.product.title} className="w-16 h-16 rounded-xl object-cover" />
              <div>
                <p className="font-semibold text-gray-900">{selected.product.title}</p>
                <p className="text-sm text-gray-500 mt-0.5">{selected.product.category.name} · {selected.product.condition}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                { label: 'Transaction ID', value: `#${selected.id.toUpperCase()}` },
                { label: 'Date', value: formatDate(selected.createdAt) },
                { label: 'Amount', value: formatCurrency(selected.amount) },
                { label: 'Escrow Fee', value: formatCurrency(selected.escrowFee) },
                { label: 'Payment Method', value: selected.paymentMethod.replace('_', ' ').toUpperCase() },
                { label: 'Delivery', value: selected.deliveryMethod.replace(/_/g, ' ') },
              ].map(item => (
                <div key={item.label} className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-gray-400">{item.label}</p>
                  <p className="font-semibold text-gray-900 mt-0.5 capitalize">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between p-4 bg-primary/5 border border-primary/20 rounded-xl">
              <div>
                <p className="text-sm font-semibold text-gray-900">Escrow Status</p>
                <p className="text-xs text-gray-500 mt-0.5">{getStatusLabel(selected.escrowStatus)}</p>
              </div>
              <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${getStatusColor(selected.status)}`}>
                {getStatusLabel(selected.status)}
              </span>
            </div>

            {selected.status === 'shipped' && (
              <Button fullWidth variant="outline">
                <ShieldCheck size={16} className="mr-2 text-primary" />
                Confirm Receipt & Release Funds
              </Button>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
