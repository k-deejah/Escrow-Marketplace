import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Heart, ShieldCheck, MapPin, Eye, Share2, ArrowLeft,
  ChevronLeft, ChevronRight, Star, MessageCircle, Package,
  Truck, RotateCcw, CheckCircle
} from 'lucide-react';
import { mockProducts } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Avatar } from '../components/ui/Avatar';
import { Badge } from '../components/ui/Badge';
import { StarRating } from '../components/ui/StarRating';
import { ProductCard } from '../components/product/ProductCard';
import { Modal } from '../components/ui/Modal';
import { formatCurrency, formatDate, cn } from '../utils/cn';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toggleWishlist, isWishlisted, addToCart, isAuthenticated } = useApp();
  const [imgIdx, setImgIdx] = useState(0);
  const [buyModal, setBuyModal] = useState(false);
  const [msgModal, setMsgModal] = useState(false);
  const [message, setMessage] = useState('');
  const [msgSent, setMsgSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const product = mockProducts.find(p => p.id === id);
  const related = mockProducts.filter(p => p.id !== id && p.category.id === product?.category.id).slice(0, 4);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="text-6xl">😕</div>
        <h2 className="text-2xl font-bold text-gray-900">Product not found</h2>
        <Link to="/marketplace"><Button variant="outline">Back to Marketplace</Button></Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleBuy = () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    addToCart(product);
    setBuyModal(true);
  };

  const handleSendMessage = () => {
    if (!message.trim()) return;
    setMsgSent(true);
    setTimeout(() => { setMsgModal(false); setMsgSent(false); setMessage(''); }, 1500);
  };

  const discountedPrice = product.discount ? product.price * (1 - product.discount / 100) : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/marketplace" className="hover:text-primary transition-colors">Marketplace</Link>
          <span>/</span>
          <Link to={`/marketplace?category=${product.category.slug}`} className="hover:text-primary transition-colors">{product.category.name}</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium line-clamp-1">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Images */}
          <div className="space-y-3">
            <div className="relative aspect-square bg-white rounded-2xl overflow-hidden shadow-card">
              <img
                src={product.images[imgIdx] ?? 'https://placehold.co/600x600?text=No+Image'}
                alt={`${product.title} – image ${imgIdx + 1}`}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <div className="absolute top-4 left-4">
                  <Badge variant={product.badge as 'hot' | 'new' | 'sale'}>
                    {product.badge === 'hot' ? '🔥 HOT' : product.badge === 'new' ? '✨ NEW' : `${product.discount}% OFF`}
                  </Badge>
                </div>
              )}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setImgIdx(i => Math.max(0, i - 1))}
                    disabled={imgIdx === 0}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow hover:bg-white disabled:opacity-30 transition-all"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => setImgIdx(i => Math.min(product.images.length - 1, i + 1))}
                    disabled={imgIdx === product.images.length - 1}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow hover:bg-white disabled:opacity-30 transition-all"
                    aria-label="Next image"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIdx(i)}
                    className={cn(
                      'w-16 h-16 rounded-xl overflow-hidden border-2 transition-all',
                      imgIdx === i ? 'border-primary' : 'border-transparent hover:border-gray-300'
                    )}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-primary font-semibold mb-1">{product.category.name}</p>
                  <h1 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight">{product.title}</h1>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center hover:border-primary transition-colors"
                    aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <Heart size={18} className={cn(wishlisted ? 'fill-primary text-primary' : 'text-gray-500')} />
                  </button>
                  <button
                    onClick={handleShare}
                    className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center hover:border-primary transition-colors"
                    aria-label="Share product"
                  >
                    {copied ? <CheckCircle size={18} className="text-green-500" /> : <Share2 size={18} className="text-gray-500" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                <span className="flex items-center gap-1"><Eye size={14} />{product.views} views</span>
                <span className="flex items-center gap-1"><MapPin size={14} />{product.location}</span>
                <span className="flex items-center gap-1 capitalize">
                  <Package size={14} />{product.condition.replace('-', ' ')}
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="bg-gray-50 rounded-2xl p-5">
              {discountedPrice ? (
                <div className="flex items-end gap-3">
                  <span className="text-3xl font-black text-gray-900">{formatCurrency(discountedPrice)}</span>
                  <span className="text-lg text-gray-400 line-through mb-0.5">{formatCurrency(product.price)}</span>
                  <Badge variant="sale" className="mb-0.5">{product.discount}% OFF</Badge>
                </div>
              ) : (
                <span className="text-3xl font-black text-gray-900">{formatCurrency(product.price)}</span>
              )}
              <p className="text-xs text-gray-500 mt-1">+ 1% escrow fee (max $100) · Free dispute resolution</p>
            </div>

            {/* Escrow badge */}
            <div className="flex items-center gap-3 p-4 bg-primary/5 border border-primary/20 rounded-2xl">
              <ShieldCheck size={24} className="text-primary flex-shrink-0" />
              <div>
                <p className="font-semibold text-gray-900 text-sm">Escrow Protected Transaction</p>
                <p className="text-xs text-gray-500">Your payment is held securely until you confirm receipt of the item.</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex gap-3">
              <Button size="lg" fullWidth onClick={handleBuy} leftIcon={<ShieldCheck size={18} />}>
                Buy with Escrow
              </Button>
              <Button size="lg" variant="outline" onClick={() => { if (!isAuthenticated) { navigate('/login'); return; } setMsgModal(true); }}>
                <MessageCircle size={18} />
              </Button>
            </div>

            {/* Trust points */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: ShieldCheck, label: 'Secure Payment' },
                { icon: Truck, label: 'Fast Delivery' },
                { icon: RotateCcw, label: 'Easy Returns' },
              ].map(item => (
                <div key={item.label} className="flex flex-col items-center gap-1.5 p-3 bg-white rounded-xl border border-gray-100 text-center">
                  <item.icon size={18} className="text-primary" />
                  <span className="text-xs text-gray-600 font-medium">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <div>
              <h2 className="font-bold text-gray-900 mb-2">Description</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Tags */}
            {product.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {product.tags.map(tag => (
                  <Link
                    key={tag}
                    to={`/marketplace?q=${tag}`}
                    className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full hover:bg-primary hover:text-white transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Seller Card */}
        <div className="bg-white rounded-2xl p-6 shadow-card mb-12">
          <h2 className="font-bold text-gray-900 text-lg mb-5">About the Seller</h2>
          <div className="flex items-start gap-4">
            <Avatar src={product.seller.avatar} name={product.seller.name} size="xl" />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-gray-900">{product.seller.name}</h3>
                {product.seller.verified && (
                  <Badge variant="info" size="sm"><ShieldCheck size={10} className="mr-1" />Verified</Badge>
                )}
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
                <StarRating rating={product.seller.rating} size={13} showValue />
                <span>·</span>
                <span>{product.seller.reviewCount} reviews</span>
                <span>·</span>
                <span>{product.seller.totalTransactions} transactions</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-gray-500 mb-3">
                <MapPin size={13} />
                {product.seller.location}
              </div>
              {product.seller.bio && (
                <p className="text-sm text-gray-500 leading-relaxed">{product.seller.bio}</p>
              )}
            </div>
            <div className="hidden sm:flex flex-col gap-2">
              <Button variant="outline" size="sm" onClick={() => { if (!isAuthenticated) { navigate('/login'); return; } setMsgModal(true); }}>
                <MessageCircle size={14} className="mr-1.5" />Message
              </Button>
              <Link to={`/profile/${product.seller.id}`}>
                <Button variant="ghost" size="sm">View Profile</Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <h2 className="font-bold text-gray-900 text-xl mb-5">Related Listings</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>

      {/* Buy Confirmation Modal */}
      <Modal isOpen={buyModal} onClose={() => setBuyModal(false)} title="Confirm Escrow Purchase" size="md">
        <div className="p-6 space-y-4">
          <div className="flex gap-4 p-4 bg-gray-50 rounded-xl">
            <img src={product.images[0]} alt={product.title} className="w-16 h-16 object-cover rounded-lg" />
            <div>
              <p className="font-semibold text-gray-900 text-sm">{product.title}</p>
              <p className="text-primary font-bold mt-1">{formatCurrency(discountedPrice ?? product.price)}</p>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Item price</span>
              <span>{formatCurrency(discountedPrice ?? product.price)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Escrow fee (1%)</span>
              <span>{formatCurrency((discountedPrice ?? product.price) * 0.01)}</span>
            </div>
            <div className="flex justify-between font-bold text-gray-900 border-t border-gray-100 pt-2">
              <span>Total</span>
              <span>{formatCurrency((discountedPrice ?? product.price) * 1.01)}</span>
            </div>
          </div>
          <div className="flex items-start gap-2 p-3 bg-primary/5 rounded-xl text-xs text-gray-600">
            <ShieldCheck size={14} className="text-primary mt-0.5 flex-shrink-0" />
            <span>Your funds are held in escrow and only released when you confirm receipt of the item.</span>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" fullWidth onClick={() => setBuyModal(false)}>Cancel</Button>
            <Button fullWidth onClick={() => { setBuyModal(false); navigate('/checkout'); }}>
              Proceed to Payment
            </Button>
          </div>
        </div>
      </Modal>

      {/* Message Modal */}
      <Modal isOpen={msgModal} onClose={() => setMsgModal(false)} title={`Message ${product.seller.name}`} size="md">
        <div className="p-6 space-y-4">
          {msgSent ? (
            <div className="text-center py-6">
              <CheckCircle size={40} className="text-green-500 mx-auto mb-3" />
              <p className="font-semibold text-gray-900">Message sent!</p>
              <p className="text-sm text-gray-500 mt-1">The seller will respond shortly.</p>
            </div>
          ) : (
            <>
              <textarea
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder={`Hi ${product.seller.name.split(' ')[0]}, I'm interested in your listing…`}
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm resize-none focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              <div className="flex gap-3">
                <Button variant="outline" fullWidth onClick={() => setMsgModal(false)}>Cancel</Button>
                <Button fullWidth onClick={handleSendMessage} disabled={!message.trim()}>Send Message</Button>
              </div>
            </>
          )}
        </div>
      </Modal>
    </div>
  );
}
