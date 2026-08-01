import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, ShieldCheck, Mail, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export default function LoginPage() {
  const { login, isLoading } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string })?.from ?? '/dashboard';

  const [email, setEmail] = useState('alex@example.com');
  const [password, setPassword] = useState('password123');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    const ok = await login(email, password);
    if (ok) navigate(from, { replace: true });
    else setError('Invalid email or password.');
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left – branding */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-dark text-white">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
            <span className="font-black text-white">M</span>
          </div>
          <span className="font-black text-xl">mart<span className="text-primary">360</span></span>
        </Link>
        <div>
          <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center mb-6">
            <ShieldCheck size={28} className="text-primary" />
          </div>
          <h2 className="text-4xl font-black leading-tight mb-4">
            Trade with complete<br /><span className="text-primary">confidence.</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Every transaction is protected by escrow. Your money is safe until you're satisfied.
          </p>
          <div className="mt-10 space-y-3">
            {['Escrow-protected payments', 'Near-instant settlement', 'Global marketplace access', '24/7 dispute resolution'].map(f => (
              <div key={f} className="flex items-center gap-3 text-sm text-gray-300">
                <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck size={11} className="text-primary" />
                </div>
                {f}
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs text-gray-600">© {new Date().getFullYear()} Mart360. All rights reserved.</p>
      </div>

      {/* Right – form */}
      <div className="flex items-center justify-center p-6 bg-gray-50">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link to="/" className="flex items-center gap-2 justify-center mb-8 lg:hidden">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="font-black text-white text-sm">M</span>
            </div>
            <span className="font-black text-xl text-gray-900">mart<span className="text-primary">360</span></span>
          </Link>

          <div className="bg-white rounded-3xl shadow-card p-8">
            <h1 className="text-2xl font-black text-gray-900 mb-1">Welcome back</h1>
            <p className="text-gray-500 text-sm mb-7">Sign in to your Mart360 account</p>

            {/* Demo hint */}
            <div className="p-3 bg-primary/5 border border-primary/20 rounded-xl mb-6 text-xs text-gray-600">
              <strong className="text-primary">Demo:</strong> email is pre-filled — just click Sign In.
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                leftIcon={<Mail size={15} />}
                autoComplete="email"
                required
              />
              <Input
                label="Password"
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password"
                leftIcon={<Lock size={15} />}
                rightIcon={
                  <button type="button" onClick={() => setShowPass(v => !v)} aria-label={showPass ? 'Hide password' : 'Show password'}>
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                }
                autoComplete="current-password"
                required
              />

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">{error}</div>
              )}

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="accent-primary" />
                  <span className="text-gray-600">Remember me</span>
                </label>
                <Link to="/forgot-password" className="text-primary hover:underline font-medium">Forgot password?</Link>
              </div>

              <Button type="submit" fullWidth size="lg" loading={isLoading}>
                Sign In
              </Button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
              <div className="relative text-center"><span className="bg-white px-3 text-xs text-gray-400">or continue with</span></div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {['Google', 'Apple'].map(provider => (
                <button
                  key={provider}
                  type="button"
                  className="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <span>{provider === 'Google' ? '🌐' : '🍎'}</span>
                  {provider}
                </button>
              ))}
            </div>

            <p className="text-center text-sm text-gray-500 mt-6">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary font-semibold hover:underline">Create one free</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
