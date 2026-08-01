import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, MapPin, Eye } from 'lucide-react';
import { type Product } from '../../types';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import { cn } from '../../utils/cn';

interface ProductCardProps {
  product: Product;
  view?: 'grid' | 'list';
}

export function ProductCard({ product, view = 'grid' }: ProductCardProps) {
  const { toggleWishlist, isWishlisted, addToCart, isAuthenticated } = useApp();
  const [imgError, setImgError] = useState(false);
  const wishlisted = isWishlisted(product.id);

  const discountedPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : null;

  if (view === 'list') {
    return (
      <div className="bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 flex gap-4 p-4 group">
        <Link to={`/product/${product.id}`} className="flex-shrink-0">
          <div className="w-32 h-32 rounded-xl overflow-hidden bg-gray-100">
            <img
              src={imgError ? 'https://placehold.co/256x256?text=No+Image' : product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={() => setImgError(true)}
            />
          </div>
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <Link to={`/product/${product.id}`}>
              <h3 className="font-semibold text-gray-900 hover:text-primary transition-colors line-clamp-1">
                {product.title}
              </h3>
            </Link>
            <button
              onClick={() => toggleWishlist(product.id)}
              className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors flex-shrink-0"
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart
                size={16}
                className={cn('transition-colors', wishlisted ? 'fill-primary text-primary' : 'text-gray-400')}
              />
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>
          <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
            <span className="flex items-center gap-1"><MapPin size={12} />{product.location}</span>
            <span className="flex items-center gap-1"><Eye size={12} />{product.views}</span>
            {product.inEscrow && (
              <span className="flex items-center gap-1 text-primary"><ShieldCheck size={12} />Escrow</span>
            )}
          </div>
          <div className="flex items-center justify-between mt-3">
            <div>
              {discountedPrice ? (
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-900">{formatCurrency(discountedPrice)}</span>
                  <span className="text-sm text-gray-400 line-through">{formatCurrency(product.price)}</span>
                </div>
              ) : (
                <span className="font-bold text-gray-900">{formatCurrency(product.price)}</span>
              )}
            </div>
            <Button size="sm" onClick={() => isAuthenticated && addToCart(product)}>
              Buy Securely
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden group">
      {/* Image */}
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden h-48">
        <img
          src={imgError ? 'https://placehold.co/400x300?text=No+Image' : product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={() => setImgError(true)}
          loading="lazy"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.badge && (
            <Badge variant={product.badge as 'hot' | 'new' | 'sale'} size="sm">
              {product.badge === 'hot' ? '🔥 HOT' : product.badge === 'new' ? '✨ NEW' : `${product.discount}% OFF`}
            </Badge>
          )}
          {product.inEscrow && (
            <Badge variant="info" size="sm">
              <ShieldCheck size={10} className="mr-1" />Escrow
            </Badge>
          )}
        </div>
        {/* Wishlist */}
        <button
          onClick={e => { e.preventDefault(); toggleWishlist(product.id); }}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            size={15}
            className={cn('transition-colors', wishlisted ? 'fill-primary text-primary' : 'text-gray-500')}
          />
        </button>
        {/* Condition */}
        <div className="absolute bottom-3 left-3">
          <span className="text-[10px] font-semibold bg-black/60 text-white px-2 py-0.5 rounded-full capitalize">
            {product.condition.replace('-', ' ')}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        <p className="text-xs text-primary font-medium mb-1">{product.category.name}</p>

        {/* Title */}
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-gray-900 text-sm leading-snug hover:text-primary transition-colors line-clamp-2 mb-2">
            {product.title}
          </h3>
        </Link>

        {/* Seller */}
        <div className="flex items-center gap-2 mb-3">
          <Avatar src={product.seller.avatar} name={product.seller.name} size="xs" />
          <span className="text-xs text-gray-500 truncate">{product.seller.name}</span>
          {product.seller.verified && (
            <ShieldCheck size={12} className="text-primary flex-shrink-0" />
          )}
        </div>

        {/* Price & Location */}
        <div className="flex items-center justify-between mb-3">
          <div>
            {discountedPrice ? (
              <div>
                <span className="font-bold text-gray-900">{formatCurrency(discountedPrice)}</span>
                <span className="text-xs text-gray-400 line-through ml-1.5">{formatCurrency(product.price)}</span>
              </div>
            ) : (
              <span className="font-bold text-gray-900">{formatCurrency(product.price)}</span>
            )}
          </div>
          <span className="text-xs text-gray-400 flex items-center gap-1">
            <MapPin size={10} />
            {product.location.split(',')[0]}
          </span>
        </div>

        {/* CTA */}
        <Link to={`/product/${product.id}`}>
          <Button variant="outline" size="sm" fullWidth>
            View Details
          </Button>
        </Link>
      </div>
    </div>
  );
}
