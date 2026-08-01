import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Upload, X, CheckCircle, ImagePlus, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { mockCategories } from '../data/mockData';

const STEPS = ['Details', 'Pricing', 'Review'];
const CONDITIONS = [
  { value: 'new', label: 'New — Unused, in original packaging' },
  { value: 'like-new', label: 'Like New — Used once or twice, flawless' },
  { value: 'good', label: 'Good — Light use, minor signs of wear' },
  { value: 'fair', label: 'Fair — Noticeable wear but fully functional' },
  { value: 'poor', label: 'Poor — Heavy wear, may need repair' },
];

export default function SellPage() {
  const { isAuthenticated } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', category: '', condition: 'good',
    price: '', currency: 'USD', location: '', tags: '',
    deliveryOptions: 'shipping',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [images, setImages] = useState<string[]>([]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔒</div>
          <h2 className="font-bold text-gray-900 text-xl mb-2">Sign in to sell</h2>
          <p className="text-gray-500 mb-5">Create an account or sign in to list your item.</p>
          <Link to="/login"><Button>Sign In to Sell</Button></Link>
        </div>
      </div>
    );
  }

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const validateStep = () => {
    const e: Record<string, string> = {};
    if (step === 0) {
      if (!form.title.trim()) e.title = 'Title is required.';
      if (!form.description.trim()) e.description = 'Description is required.';
      if (!form.category) e.category = 'Select a category.';
    }
    if (step === 1) {
      if (!form.price || Number(form.price) <= 0) e.price = 'Enter a valid price.';
      if (!form.location.trim()) e.location = 'Location is required.';
    }
    return e;
  };

  const next = () => {
    const errs = validateStep();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStep(s => s + 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const handleImageAdd = () => {
    const urls = [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&q=80',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80',
    ];
    if (images.length < 4) setImages(prev => [...prev, urls[prev.length % urls.length]]);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center bg-white rounded-3xl p-12 shadow-card max-w-md">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle size={32} className="text-green-500" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-2">Listing Published!</h2>
          <p className="text-gray-500 mb-2">
            <strong className="text-gray-900">"{form.title}"</strong> is now live on the marketplace.
          </p>
          <p className="text-sm text-gray-400 mb-8">Buyers can now find and purchase your item with escrow protection.</p>
          <div className="flex flex-col gap-3">
            <Link to="/marketplace"><Button fullWidth>View on Marketplace</Button></Link>
            <Link to="/dashboard"><Button variant="outline" fullWidth>Go to Dashboard</Button></Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6">
          <h1 className="text-2xl font-black text-gray-900 mb-4">Create a Listing</h1>
          {/* Stepper */}
          <div className="flex items-center gap-0">
            {STEPS.map((s, i) => (
              <React.Fragment key={s}>
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    i < step ? 'bg-green-500 text-white' :
                    i === step ? 'bg-primary text-white' :
                    'bg-gray-200 text-gray-400'
                  }`}>
                    {i < step ? '✓' : i + 1}
                  </div>
                  <span className={`text-sm font-medium ${i === step ? 'text-primary' : 'text-gray-400'}`}>{s}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-3 transition-all ${i < step ? 'bg-green-500' : 'bg-gray-200'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <div className="bg-white rounded-2xl shadow-card p-8">
          {step === 0 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-gray-900">Item Details</h2>
              <Input label="Title" value={form.title} onChange={set('title')} placeholder="e.g. MacBook Air M2 – Space Gray" error={errors.title} />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea
                  value={form.description}
                  onChange={set('description')}
                  placeholder="Describe your item thoroughly — condition, included accessories, any defects…"
                  rows={5}
                  className={`w-full px-4 py-3 rounded-xl border text-sm resize-none focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 ${errors.description ? 'border-red-400' : 'border-gray-200'}`}
                />
                {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
              </div>
              <Select
                label="Category"
                value={form.category}
                onChange={set('category')}
                options={[{ value: '', label: 'Select category…' }, ...mockCategories.map(c => ({ value: c.id, label: `${c.icon} ${c.name}` }))]}
                error={errors.category}
              />
              <Select
                label="Condition"
                value={form.condition}
                onChange={set('condition')}
                options={CONDITIONS}
              />
              {/* Image upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Photos (max 4)</label>
                <div className="flex gap-3 flex-wrap">
                  {images.map((img, i) => (
                    <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-100">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                      <button
                        onClick={() => setImages(prev => prev.filter((_, idx) => idx !== i))}
                        className="absolute top-1 right-1 w-5 h-5 bg-black/60 rounded-full flex items-center justify-center"
                      >
                        <X size={10} className="text-white" />
                      </button>
                    </div>
                  ))}
                  {images.length < 4 && (
                    <button
                      onClick={handleImageAdd}
                      className="w-20 h-20 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-1 hover:border-primary hover:bg-primary/5 transition-colors"
                    >
                      <ImagePlus size={20} className="text-gray-400" />
                      <span className="text-xs text-gray-400">Add</span>
                    </button>
                  )}
                </div>
              </div>
              <Input
                label="Tags (comma separated)"
                value={form.tags}
                onChange={set('tags')}
                placeholder="apple, laptop, m2, macbook"
                hint="Helps buyers find your listing"
              />
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-gray-900">Pricing & Shipping</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1">
                  <Input
                    label="Price"
                    type="number"
                    value={form.price}
                    onChange={set('price')}
                    placeholder="0.00"
                    error={errors.price}
                    leftIcon={<span className="text-gray-400 font-medium text-sm">$</span>}
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <Select
                    label="Currency"
                    value={form.currency}
                    onChange={set('currency')}
                    options={[
                      { value: 'USD', label: '🇺🇸 USD' },
                      { value: 'EUR', label: '🇪🇺 EUR' },
                      { value: 'GBP', label: '🇬🇧 GBP' },
                      { value: 'NGN', label: '🇳🇬 NGN' },
                    ]}
                  />
                </div>
              </div>
              <Input
                label="Location"
                value={form.location}
                onChange={set('location')}
                placeholder="City, Country"
                error={errors.location}
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Options</label>
                <div className="space-y-2">
                  {[
                    { value: 'shipping', label: 'Standard Shipping', desc: 'Ship via courier or postal service' },
                    { value: 'pickup', label: 'Local Pickup', desc: 'Buyer collects in person' },
                    { value: 'both', label: 'Shipping + Pickup', desc: 'Buyer chooses' },
                  ].map(opt => (
                    <label key={opt.value} className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition-all ${form.deliveryOptions === opt.value ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input
                        type="radio"
                        name="delivery"
                        value={opt.value}
                        checked={form.deliveryOptions === opt.value}
                        onChange={set('deliveryOptions')}
                        className="accent-primary"
                      />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{opt.label}</p>
                        <p className="text-xs text-gray-500">{opt.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              {/* Escrow note */}
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl text-sm">
                <p className="font-semibold text-gray-900 mb-1">💡 Escrow Fee</p>
                <p className="text-gray-500 text-xs">
                  Mart360 charges a 1% escrow fee (max $100) per transaction. This is deducted from the buyer's total payment.
                  {form.price && Number(form.price) > 0 && (
                    <span className="text-primary font-semibold"> Estimated fee: ${(Number(form.price) * 0.01).toFixed(2)}.</span>
                  )}
                </p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-gray-900">Review Your Listing</h2>
              <div className="bg-gray-50 rounded-xl p-5 space-y-3">
                {images[0] && (
                  <img src={images[0]} alt="" className="w-full h-40 object-cover rounded-xl" />
                )}
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    { label: 'Title', value: form.title || '—' },
                    { label: 'Category', value: mockCategories.find(c => c.id === form.category)?.name || '—' },
                    { label: 'Condition', value: form.condition },
                    { label: 'Price', value: form.price ? `$${Number(form.price).toLocaleString()}` : '—' },
                    { label: 'Location', value: form.location || '—' },
                    { label: 'Delivery', value: form.deliveryOptions.replace('_', ' ') },
                  ].map(item => (
                    <div key={item.label}>
                      <p className="text-xs text-gray-400">{item.label}</p>
                      <p className="font-semibold text-gray-900 capitalize">{item.value}</p>
                    </div>
                  ))}
                </div>
                {form.description && (
                  <div>
                    <p className="text-xs text-gray-400">Description</p>
                    <p className="text-sm text-gray-600 mt-0.5">{form.description}</p>
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-400">By publishing, you agree to Mart360's Seller Terms and Escrow Agreement.</p>
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-3 mt-8">
            {step > 0 && (
              <Button variant="outline" onClick={() => setStep(s => s - 1)} fullWidth>Back</Button>
            )}
            {step < STEPS.length - 1 ? (
              <Button onClick={next} fullWidth rightIcon={<ChevronRight size={16} />}>Continue</Button>
            ) : (
              <Button onClick={handleSubmit} loading={loading} fullWidth leftIcon={<Upload size={16} />}>
                Publish Listing
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
