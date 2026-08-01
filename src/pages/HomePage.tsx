import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck, Zap, Globe, ArrowRight, ChevronDown,
  Star, CheckCircle, TrendingUp, Users, Package
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/product/ProductCard';
import { Avatar } from '../components/ui/Avatar';
import { StarRating } from '../components/ui/StarRating';
import { mockProducts, mockCategories, faqs, testimonials } from '../data/mockData';

/* ─── Hero ─────────────────────────────────────────── */
function Hero() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/marketplace${query ? `?q=${encodeURIComponent(query)}` : ''}`);
  };

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background gradient blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-36">
        <div className="text-center max-w-3xl mx-auto">
          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-6 animate-fade-in">
            <ShieldCheck size={14} />
            Trusted Escrow-Powered Marketplace
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-4 animate-slide-up">
            Trade Locally.{' '}
            <span className="text-primary">Own Digitally.</span>
          </h1>

          <p className="text-lg text-gray-500 mb-8 leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Our escrow marketplace protects buyers and sellers at every step. Find incredible deals while staying completely safe and secure.
          </p>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex gap-2 max-w-xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: '0.15s' }}>
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search products, electronics, cameras…"
              className="flex-1 px-5 py-3 rounded-2xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 shadow-sm"
            />
            <Button type="submit" size="lg">Search</Button>
          </form>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Link to="/marketplace">
              <Button size="lg" leftIcon={<Package size={18} />}>Browse Marketplace</Button>
            </Link>
            <Link to="/how-it-works">
              <Button size="lg" variant="outline" rightIcon={<ArrowRight size={18} />}>See How It Works</Button>
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 mt-10 text-sm text-gray-500 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            {[
              { icon: Users, label: '50K+ Users' },
              { icon: ShieldCheck, label: '100% Secure' },
              { icon: TrendingUp, label: '$12M+ Traded' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-1.5">
                <item.icon size={15} className="text-primary" />
                <span className="font-medium text-gray-700">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hero product preview */}
        <div className="mt-16 relative max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
            {/* Mock browser chrome */}
            <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 bg-white rounded-lg px-4 py-1 text-xs text-gray-400 border border-gray-200 max-w-xs mx-auto">
                mart360.io/marketplace
              </div>
            </div>
            {/* Featured products grid */}
            <div className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {mockProducts.slice(0, 4).map(product => (
                <Link key={product.id} to={`/product/${product.id}`} className="group">
                  <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 mb-2">
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <p className="text-xs font-semibold text-gray-800 line-clamp-1">{product.title}</p>
                  <p className="text-xs text-primary font-bold mt-0.5">${product.price.toLocaleString()}</p>
                </Link>
              ))}
            </div>
          </div>
          {/* Floating badge */}
          <div className="absolute -top-4 -right-4 bg-primary text-white px-4 py-2 rounded-2xl text-xs font-bold shadow-glow rotate-3">
            🔒 Escrow Protected
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Why Mart360 ───────────────────────────────────── */
function WhySection() {
  const features = [
    {
      icon: ShieldCheck,
      title: 'Escrow Protection',
      desc: 'Funds are held securely until both parties confirm the transaction is complete. Zero risk for buyers and sellers.',
      color: 'bg-primary/10 text-primary',
    },
    {
      icon: Zap,
      title: 'Near-Instant Settlement',
      desc: 'Once the buyer confirms receipt, funds are released to the seller within 24 hours. Fast, frictionless, fair.',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: Globe,
      title: 'Global Access',
      desc: 'Trade locally or internationally. Our platform supports multi-currency transactions across 50+ countries.',
      color: 'bg-green-100 text-green-600',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Why Mart360?</p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
            Securing <span className="text-primary">The Future</span> Of Trade
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            We built the missing layer of trust that every marketplace needs. Real protection for real people.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map(f => (
            <div key={f.title} className="bg-white rounded-2xl p-7 shadow-card hover:shadow-card-hover transition-all duration-300 group">
              <div className={`w-12 h-12 rounded-2xl ${f.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <f.icon size={22} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── How It Works ──────────────────────────────────── */
function HowItWorks() {
  const steps = [
    {
      num: '01',
      icon: Package,
      title: 'List or Browse',
      desc: 'Sellers list items with complete details. Buyers search and find what they need using smart filters.',
    },
    {
      num: '02',
      icon: ShieldCheck,
      title: 'Buy with Escrow',
      desc: "Buyer pays into escrow. Funds are securely held — the seller can't access them until delivery is confirmed.",
    },
    {
      num: '03',
      icon: CheckCircle,
      title: 'Confirm & Release',
      desc: 'Buyer confirms receipt. Funds are released instantly. Both parties leave a review.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Simple Process</p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
            How It <span className="text-primary">Works</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">Three steps. Total protection. Complete confidence.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-10 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20" aria-hidden="true" />
          {steps.map((step, i) => (
            <div key={step.num} className="relative text-center group">
              <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 group-hover:bg-primary transition-all duration-300 mb-5 mx-auto">
                <step.icon size={28} className="text-primary group-hover:text-white transition-colors" />
                <span className="absolute -top-2 -right-2 w-6 h-6 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/how-it-works">
            <Button variant="outline" rightIcon={<ArrowRight size={16} />}>Learn More</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Featured Products ─────────────────────────────── */
function FeaturedProducts() {
  const featured = mockProducts.filter(p => p.featured || p.badge).slice(0, 4);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-1">Hot Picks</p>
            <h2 className="text-3xl font-black text-gray-900">Featured Listings</h2>
          </div>
          <Link to="/marketplace" className="text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
            View All <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Categories ────────────────────────────────────── */
function Categories() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-1">Browse</p>
            <h2 className="text-3xl font-black text-gray-900">Categories</h2>
            <p className="text-gray-500 text-sm mt-1">Your world, your categories.</p>
          </div>
          <Link to="/marketplace" className="text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
            Explore Marketplace <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {mockCategories.map(cat => (
            <Link
              key={cat.id}
              to={`/marketplace?category=${cat.slug}`}
              className="group flex flex-col items-center gap-3 p-4 bg-gray-50 rounded-2xl hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold text-gray-700 group-hover:text-white transition-colors">{cat.name}</p>
                <p className="text-[10px] text-gray-400 group-hover:text-white/70 transition-colors">{cat.productCount.toLocaleString()}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Category product preview */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {mockProducts.slice(4, 8).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ ───────────────────────────────────────────── */
function FAQ() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Got Questions?</p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-gray-500 mt-3">Everything you need to know about Mart360.</p>
        </div>
        <div className="space-y-3">
          {faqs.map(faq => (
            <div key={faq.id} className="bg-white rounded-2xl shadow-card overflow-hidden">
              <button
                className="w-full flex items-center justify-between p-5 text-left group"
                onClick={() => setOpen(open === faq.id ? null : faq.id)}
                aria-expanded={open === faq.id}
              >
                <span className="font-semibold text-gray-900 text-sm pr-4">{faq.question}</span>
                <ChevronDown
                  size={18}
                  className={`text-gray-400 flex-shrink-0 transition-transform duration-200 group-hover:text-primary ${open === faq.id ? 'rotate-180 text-primary' : ''}`}
                />
              </button>
              {open === faq.id && (
                <div className="px-5 pb-5 text-sm text-gray-500 leading-relaxed border-t border-gray-100 pt-4 animate-slide-down">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ──────────────────────────────────── */
function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Real Reviews</p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
            <span className="text-primary">Testimonials</span>
          </h2>
          <p className="text-gray-500 mt-3">Trusted by traders worldwide.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <div key={t.id} className="bg-gray-50 rounded-2xl p-7 hover:shadow-card-hover transition-all duration-300">
              <StarRating rating={5} className="mb-4" />
              <p className="text-gray-700 text-sm leading-relaxed mb-5 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <Avatar src={t.user.avatar} name={t.user.name} size="md" />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.user.name}</p>
                  <p className="text-xs text-gray-500">{t.user.role === 'seller' ? 'Seller' : 'Buyer'} · {t.user.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Banner ────────────────────────────────────── */
function CTABanner() {
  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-primary rounded-3xl px-8 py-14 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" aria-hidden="true">
            <div className="absolute top-4 left-8 w-32 h-32 rounded-full bg-white blur-2xl" />
            <div className="absolute bottom-4 right-8 w-48 h-48 rounded-full bg-white blur-3xl" />
          </div>
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-black mb-3">
              Start Trading With Confidence
            </h2>
            <p className="text-white/80 mb-8 max-w-md mx-auto">
              Join over 50,000 traders who use Mart360 to buy and sell safely every day.
            </p>
            <Link to="/register">
              <Button
                size="xl"
                className="bg-white !text-primary hover:bg-gray-50 shadow-lg hover:shadow-xl"
              >
                Create Account — It's Free
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Stats ─────────────────────────────────────────── */
function Stats() {
  const stats = [
    { value: '50K+', label: 'Active Users' },
    { value: '$12M+', label: 'Value Traded' },
    { value: '99.8%', label: 'Success Rate' },
    { value: '50+', label: 'Countries' },
  ];

  return (
    <section className="py-16 bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map(s => (
            <div key={s.label}>
              <p className="text-3xl sm:text-4xl font-black text-primary mb-1">{s.value}</p>
              <p className="text-gray-400 text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Page ──────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <WhySection />
      <HowItWorks />
      <FeaturedProducts />
      <Categories />
      <FAQ />
      <Testimonials />
      <CTABanner />
    </>
  );
}
