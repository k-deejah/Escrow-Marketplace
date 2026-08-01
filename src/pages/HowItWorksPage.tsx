import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Globe, Package, CreditCard, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function HowItWorksPage() {
  const steps = [
    {
      num: '01', icon: Package, color: 'bg-blue-50 text-blue-600 border-blue-200',
      title: 'List or Find an Item',
      desc: 'Sellers create detailed listings with photos, descriptions, and pricing. Buyers search using smart filters to find exactly what they need.',
      details: ['Upload up to 8 high-quality photos', 'Set your price and delivery options', 'Choose escrow protection level', 'Publish to 50,000+ buyers'],
    },
    {
      num: '02', icon: CreditCard, color: 'bg-orange-50 text-orange-600 border-orange-200',
      title: 'Buyer Pays into Escrow',
      desc: "The buyer submits payment, which is held in a secure, regulated escrow account. The seller is notified but cannot access the funds yet.",
      details: ['Multiple payment methods accepted', 'Bank-grade 256-bit encryption', 'Funds verified before seller ships', 'Zero charge-back risk for sellers'],
    },
    {
      num: '03', icon: ShieldCheck, color: 'bg-primary/10 text-primary border-primary/30',
      title: 'Seller Ships the Item',
      desc: 'With payment secured, the seller ships the item and provides a tracking number. Mart360 monitors the delivery status in real-time.',
      details: ['Seller must ship within 5 days', 'Tracking number required', 'Mart360 monitors logistics', 'Buyer receives delivery alerts'],
    },
    {
      num: '04', icon: CheckCircle, color: 'bg-green-50 text-green-600 border-green-200',
      title: 'Buyer Confirms & Funds Release',
      desc: "Once the buyer receives and is satisfied with the item, they confirm delivery. Funds are instantly released to the seller's account.",
      details: ['72-hour inspection window', 'One-click delivery confirmation', 'Instant fund release to seller', 'Both parties leave reviews'],
    },
  ];

  const protections = [
    {
      icon: ShieldCheck,
      title: 'Buyer Protection',
      items: ['Item not received', 'Item significantly different from description', 'Item damaged in transit', 'Unauthorized transactions'],
    },
    {
      icon: Zap,
      title: 'Seller Protection',
      items: ["Can't ship without confirmed payment", 'Zero chargeback risk', 'Dispute mediation support', 'Verified buyer identities'],
    },
    {
      icon: Globe,
      title: 'Platform Guarantees',
      items: ['Licensed escrow provider', 'Segregated fund accounts', '24/7 fraud monitoring', '$500K transaction insurance'],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-dark to-dark-800 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            <ShieldCheck size={14} />How Escrow Works
          </div>
          <h1 className="text-4xl sm:text-5xl font-black mb-4">
            Trade with <span className="text-primary">Zero Risk</span>
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            Mart360's escrow system creates a trusted middleman for every transaction — protecting both buyers and sellers from the moment of payment to delivery.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-gray-900">The <span className="text-primary">4-Step</span> Escrow Process</h2>
          </div>
          <div className="space-y-6">
            {steps.map((step, i) => (
              <div key={step.num} className={`bg-white rounded-2xl p-7 shadow-card border-l-4 ${step.color.includes('blue') ? 'border-blue-500' : step.color.includes('orange') ? 'border-orange-500' : step.color.includes('primary') ? 'border-primary' : 'border-green-500'}`}>
                <div className="flex flex-col sm:flex-row gap-5">
                  <div className={`w-14 h-14 rounded-2xl border-2 ${step.color} flex items-center justify-center flex-shrink-0`}>
                    <step.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Step {i + 1}</span>
                    </div>
                    <h3 className="text-xl font-black text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-500 mb-4 leading-relaxed">{step.desc}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {step.details.map(d => (
                        <div key={d} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle size={13} className="text-green-500 flex-shrink-0" />
                          {d}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Protections */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-gray-900">What We <span className="text-primary">Protect</span></h2>
            <p className="text-gray-500 mt-3">Comprehensive coverage for both sides of every deal.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {protections.map(p => (
              <div key={p.title} className="bg-gray-50 rounded-2xl p-7">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                  <p.icon size={22} className="text-primary" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-4">{p.title}</h3>
                <ul className="space-y-2.5">
                  {p.items.map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle size={14} className="text-green-500 flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dispute resolution */}
      <section className="py-16 px-4 bg-amber-50 border-y border-amber-100">
        <div className="max-w-3xl mx-auto text-center">
          <AlertCircle size={36} className="text-amber-500 mx-auto mb-4" />
          <h2 className="text-2xl font-black text-gray-900 mb-3">What Happens in a Dispute?</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            If a buyer and seller can't agree, Mart360's dispute team steps in. We review all evidence — photos, messages, tracking info — and make a binding decision within 5–7 business days. Escrow funds remain frozen until resolved.
          </p>
          <Link to="/help">
            <Button variant="outline" rightIcon={<ArrowRight size={16} />}>Learn About Disputes</Button>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-white text-center">
        <h2 className="text-3xl font-black text-gray-900 mb-3">Ready to Trade Safely?</h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">Create your free account and make your first escrow-protected transaction today.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/register"><Button size="lg">Get Started Free</Button></Link>
          <Link to="/marketplace"><Button size="lg" variant="outline" rightIcon={<ArrowRight size={16} />}>Browse Marketplace</Button></Link>
        </div>
      </section>
    </div>
  );
}
