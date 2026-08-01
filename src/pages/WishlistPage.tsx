import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockProducts } from '../data/mockData';
import { ProductCard } from '../components/product/ProductCard';
import { Button } from '../components/ui/Button';

export default function WishlistPage() {
  const { wishlist, isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Heart size={40} className="text-gray-300 mx-auto mb-3" />
          <h2 className="font-bold text-gray-900 mb-2">Sign in to view your wishlist</h2>
          <Link to="/login"><Button>Sign In</Button></Link>
        </div>
      </div>
    );
  }

  const wishlisted = mockProducts.filter(p => wishlist.includes(p.id));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-black text-gray-900">My Wishlist</h1>
          <p className="text-sm text-gray-500 mt-0.5">{wishlisted.length} saved items</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {wishlisted.length === 0 ? (
          <div className="bg-white rounded-2xl p-16 text-center shadow-card">
            <Heart size={48} className="text-gray-200 mx-auto mb-4" />
            <h3 className="font-bold text-gray-900 text-lg mb-2">Your wishlist is empty</h3>
            <p className="text-gray-500 mb-6">Save items you're interested in by clicking the heart icon.</p>
            <Link to="/marketplace"><Button leftIcon={<ShoppingBag size={16} />}>Browse Marketplace</Button></Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {wishlisted.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
