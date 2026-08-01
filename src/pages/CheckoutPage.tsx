import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, CreditCard, Building2, Smartphone, CheckCircle, Lock, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { formatCurrency } from '../utils/cn';

const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
  { id: 'bank', label: 'Bank Transfer', icon: Building2 },
  { id: 'mobile', label: 'Mobile Money', icon: Smartphone },
];

export default function CheckoutPage() {
  const { cart, clearCart, isAuthenticated } = useApp();
  const navigate = useNavigate();
  const [payMethod, setPayMethod] = useState('card');
  const [step, setStep] = useState<'payment' | 'confirm' | 'success'>('payment');
  const [loading, setLoading] = useState(false);
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔒</div>
          <h2 className="font-bold text-gray-900 mb-2">Sign in to checkout</h2>
          <Link to="/login"><Button>Sign In</Button></Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0 && step !== 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🛒</div>
          <h2 className="font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-5">Add items from the marketplace to checkout.</p>
          <Link to="/marketplace"><Button>Browse Marketplace</Button></Link>
        </div>
      </div>
    );
  }

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const escrowFee = subtotal * 0.01;
  const total = subtotal + escrowFee;

  const validate = () => {
    const e: Record<string, string> = {};
    if (payMethod === 'card') {
      if (card.number.replace(/\s/g, '').length < 16) e.number = 'Enter a valid card number.';
      if (!card.name.trim()) e.name = 'Cardholder name required.';
      if (card.expiry.length < 5) e.expiry = 'Enter expiry (MM/YY).';
      if (card.cvv.length < 3) e.cvv = 'Enter 3-digit CVV.';
    }
    return e;
  };

  const handlePay = async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    await new Promise(r => setTimeout(r, 2000));
    setLoading(false);
    setStep('confirm');
  };

  const handleConfirm = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    clearCart();
    setStep('success');
  };

  const formatCard = (v: string) =>
    v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();

  const formatExpiry = (v: string) =>
    v.replace(/\D/g, '').slice(0, 4).replace(/^(.{2})(.+)$/, '$1/$2');

  if (step === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center bg-white rounded-3xl p-12 shadow-card max-w-md">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle size={40} className="text-green-500" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-2">Payment Successful!</h2>
          <p className="text-gray-500 mb-2">Your funds are now held securely in escrow.</p>
          <p className="text-sm text-gray-400 mb-8">
            The seller has been notified and will ship your item shortly. You'll receive a tracking number via email.
          </p>
          <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl text-sm text-gray-600 mb-8 flex items-start gap-2">
            <ShieldCheck size={16} className="text-primary mt-0.5 flex-shrink-0" />
            <span>Funds will be released to the seller only after you confirm delivery.</span>
          </div>
          <div className="flex flex-col gap-3">
            <Link to="/dashboard/transactions"><Button fullWidth>Track Transaction</Button></Link>
            <Link to="/marketplace"><Button variant="outline" fullWidth>Continue Shopping</Button></Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-200 rounded-xl transition-colors">
            <ArrowLeft size={18} />
          </button>
          <h1 className="text-2xl font-black text-gray-900">Checkout</h1>
          <div className="ml-auto flex items-center gap-2 text-sm text-gray-500">
            <Lock size={14} className="text-primary" />
            Secured by Mart360 Escrow
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left */}
          <div className="lg:col-span-3 space-y-5">
            {step === 'payment' && (
              <>
                {/* Payment Method */}
                <div className="bg-white rounded-2xl p-6 shadow-card">
                  <h2 className="font-bold text-gray-900 mb-4">Payment Method</h2>
                  <div className="space-y-3">
                    {PAYMENT_METHODS.map(m => (
                      <label
                        key={m.id}
                        className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition-all ${payMethod === m.id ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'}`}
                      >
                        <input type="radio" name="payment" value={m.id} checked={payMethod === m.id} onChange={() => setPayMethod(m.id)} className="accent-primary" />
                        <m.icon size={18} className={payMethod === m.id ? 'text-primary' : 'text-gray-500'} />
                        <span className="font-medium text-gray-700 text-sm">{m.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {payMethod === 'card' && (
                  <div className="bg-white rounded-2xl p-6 shadow-card space-y-4">
                    <h2 className="font-bold text-gray-900">Card Details</h2>
                    <Input
                      label="Card Number"
                      value={card.number}
                      onChange={e => setCard(c => ({ ...c, number: formatCard(e.target.value) }))}
                      placeholder="1234 5678 9012 3456"
                      error={errors.number}
                      leftIcon={<CreditCard size={15} />}
                      maxLength={19}
                    />
                    <Input
                      label="Cardholder Name"
                      value={card.name}
                      onChange={e => setCard(c => ({ ...c, name: e.target.value }))}
                      placeholder="Ada Okonkwo"
                      error={errors.name}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Expiry"
                        value={card.expiry}
                        onChange={e => setCard(c => ({ ...c, expiry: formatExpiry(e.target.value) }))}
                        placeholder="MM/YY"
                        error={errors.expiry}
                        maxLength={5}
                      />
                      <Input
                        label="CVV"
                        value={card.cvv}
                        onChange={e => setCard(c => ({ ...c, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) }))}
                        placeholder="123"
                        error={errors.cvv}
                        type="password"
                        maxLength={4}
                      />
                    </div>
                  </div>
                )}

                {payMethod === 'bank' && (
                  <div className="bg-white rounded-2xl p-6 shadow-card">
                    <h2 className="font-bold text-gray-900 mb-3">Bank Transfer Details</h2>
                    <div className="space-y-2 text-sm">
                      {[
                        { label: 'Bank', value: 'Mart360 Escrow Bank' },
                        { label: 'Account Number', value: '0123456789' },
                        { label: 'Routing Number', value: '021000021' },
                        { label: 'Reference', value: `TXN-${Date.now().toString().slice(-8)}` },
                      ].map(item => (
                        <div key={item.label} className="flex justify-between p-3 bg-gray-50 rounded-xl">
                          <span className="text-gray-500">{item.label}</span>
                          <span className="font-semibold text-gray-900">{item.value}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-gray-400 mt-3">Transfer within 24 hours to avoid cancellation.</p>
                  </div>
                )}

                <Button fullWidth size="lg" onClick={handlePay} loading={loading} leftIcon={<ShieldCheck size={18} />}>
                  Pay {formatCurrency(total)} Securely
                </Button>
              </>
            )}

            {step === 'confirm' && (
              <div className="bg-white rounded-2xl p-8 shadow-card text-center space-y-5">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <ShieldCheck size={30} className="text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-900 mb-2">Ready to Fund Escrow</h2>
                  <p className="text-gray-500 text-sm">
                    You're about to send <strong>{formatCurrency(total)}</strong> into secure escrow.
                    The seller will be notified and must ship within 5 business days.
                  </p>
                </div>
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-700 text-left">
                  <strong>Before you confirm:</strong> Make sure the product details in your cart are correct. Once funds are in escrow, they can only be returned via dispute resolution.
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" fullWidth onClick={() => setStep('payment')}>Back</Button>
                  <Button fullWidth loading={loading} onClick={handleConfirm}>
                    Confirm & Fund Escrow
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-card overflow-hidden sticky top-20">
              <div className="p-5 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Order Summary</h2>
              </div>
              <div className="p-5 space-y-3">
                {cart.map(item => (
                  <div key={item.product.id} className="flex gap-3">
                    <img src={item.product.images[0]} alt={item.product.title} className="w-14 h-14 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 line-clamp-2">{item.product.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-gray-900 text-sm flex-shrink-0">{formatCurrency(item.product.price)}</p>
                  </div>
                ))}
              </div>
              <div className="p-5 border-t border-gray-100 space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span><span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Escrow Fee (1%)</span><span>{formatCurrency(escrowFee)}</span>
                </div>
                <div className="flex justify-between font-black text-gray-900 text-base border-t border-gray-100 pt-3 mt-1">
                  <span>Total</span><span>{formatCurrency(total)}</span>
                </div>
              </div>
              <div className="p-5 pt-0">
                <div className="flex items-center gap-2 p-3 bg-primary/5 rounded-xl text-xs text-gray-500">
                  <ShieldCheck size={14} className="text-primary flex-shrink-0" />
                  <span>Protected by Mart360 Escrow — funds only released after you confirm delivery.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
