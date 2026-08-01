import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Calendar, ShieldCheck, Star, Package, MessageCircle, Edit } from 'lucide-react';
import { mockUsers, mockProducts, mockReviews } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { StarRating } from '../components/ui/StarRating';
import { ProductCard } from '../components/product/ProductCard';
import { formatDate } from '../utils/cn';

export default function ProfilePage() {
  const { id } = useParams<{ id: string }>();
  const { currentUser, isAuthenticated } = useApp();
  const [tab, setTab] = useState<'listings' | 'reviews'>('listings');

  const userId = id ?? 'current';
  const user = userId === 'current'
    ? currentUser ?? mockUsers[4]
    : mockUsers.find(u => u.id === userId) ?? mockUsers[0];

  const isOwnProfile = userId === 'current' || user.id === currentUser?.id;
  const userListings = mockProducts.filter(p => p.seller.id === user.id || (!isOwnProfile ? true : mockProducts.slice(0, 3)));
  const userReviews = mockReviews.filter(r => r.reviewee.id === user.id || r.reviewer.id === user.id);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Cover */}
      <div className="h-40 bg-gradient-to-r from-primary to-primary-dark relative">
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E\")" }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 pb-12">
        {/* Profile card */}
        <div className="bg-white rounded-2xl shadow-card p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <Avatar
              src={user.avatar}
              name={user.name}
              size="xl"
              showBorder
              className="ring-4 ring-white shadow-lg"
            />
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-black text-gray-900">{user.name}</h1>
                    {user.verified && (
                      <Badge variant="info" size="sm">
                        <ShieldCheck size={10} className="mr-1" />Verified
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><MapPin size={13} />{user.location}</span>
                    <span className="flex items-center gap-1"><Calendar size={13} />Joined {formatDate(user.joinedDate)}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  {isOwnProfile ? (
                    <Link to="/profile/edit">
                      <Button variant="outline" size="sm" leftIcon={<Edit size={14} />}>Edit Profile</Button>
                    </Link>
                  ) : (
                    <Button size="sm" leftIcon={<MessageCircle size={14} />}>Message</Button>
                  )}
                </div>
              </div>
              {user.bio && (
                <p className="text-sm text-gray-500 mt-3 leading-relaxed">{user.bio}</p>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100">
            {[
              { label: 'Transactions', value: user.totalTransactions },
              { label: 'Reviews', value: user.reviewCount },
              { label: 'Rating', value: user.rating?.toFixed(1) ?? '—' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-black text-gray-900">{s.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Star rating */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <StarRating rating={user.rating ?? 0} showValue size={16} />
            <span className="text-sm text-gray-500">({user.reviewCount} reviews)</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-5 bg-white rounded-t-2xl overflow-hidden shadow-sm">
          {(['listings', 'reviews'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-4 text-sm font-semibold transition-colors capitalize ${
                tab === t ? 'text-primary border-b-2 border-primary bg-primary/5' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {t === 'listings' ? (
                <span className="flex items-center justify-center gap-2"><Package size={15} />Listings ({mockProducts.slice(0, 4).length})</span>
              ) : (
                <span className="flex items-center justify-center gap-2"><Star size={15} />Reviews ({userReviews.length || 3})</span>
              )}
            </button>
          ))}
        </div>

        {tab === 'listings' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {mockProducts.slice(0, 4).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="space-y-4">
            {mockReviews.map(review => (
              <div key={review.id} className="bg-white rounded-2xl p-5 shadow-card">
                <div className="flex items-start gap-3">
                  <Avatar src={review.reviewer.avatar} name={review.reviewer.name} size="md" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-gray-900 text-sm">{review.reviewer.name}</p>
                      <p className="text-xs text-gray-400">{formatDate(review.createdAt)}</p>
                    </div>
                    <StarRating rating={review.rating} size={13} className="mt-1 mb-2" />
                    <p className="text-sm text-gray-600 leading-relaxed">{review.comment}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
