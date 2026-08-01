import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, User, Mail, Lock, ShieldCheck, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const REQUIREMENTS = [
  { label: 'At least 8 characters', test: (p: string) => p.length >= 8 },
  { label: 'One uppercase letter', test: (p: string) => /[A-Z]/.test(p) },
  { label: 'One number', test: (p: string) => /\d/.test(p) },
];

export default function RegisterPage() {
  const { register, isLoading } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Full name is required.';
    if (!form.email.includes('@')) e.email = 'Enter a valid email.';
    if (form.password.length < 8) e.password = 'Password must be at least 8 characters.';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match.';
    if (!agree) e.agree = 'You must agree to the terms.';
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    const ok = await register(form.name, form.email, form.password);
    if (ok) navigate('/dashboard');
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-dark text-white">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
            <span className="font-black text-white">M</span>
          </div>
          <span className="font-black text-xl">mart<span className="text-primary">360</span></span>
        </Link>
        <div>
          <h2 className="text-4xl font-black leading-tight mb-4">
            Join 50,000+<br /><span className="text-primary">trusted traders.</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            Create your free account and start buying or selling with full escrow protection today.
          </p>
          <div className="space-y-3">
            {['Free to join', 'Instant escrow protection', 'List items in minutes', 'Get paid same day'].map(f => (
              <div key={f} className="flex items-center gap-3 text-sm text-gray-300">
                <CheckCircle size={16} className="text-primary" />{f}
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs text-gray-600">© {new Date().getFullYear()} Mart360.</p>
      </div>

      {/* Right */}
      <div className="flex items-center justify-center p-6 bg-gray-50 overflow-y-auto">
        <div className="w-full max-w-md py-8">
          <Link to="/" className="flex items-center gap-2 justify-center mb-8 lg:hidden">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="font-black text-white text-sm">M</span>
            </div>
            <span className="font-black text-xl text-gray-900">mart<span className="text-primary">360</span></span>
          </Link>

          <div className="bg-white rounded-3xl shadow-card p-8">
            <h1 className="text-2xl font-black text-gray-900 mb-1">Create your account</h1>
            <p className="text-gray-500 text-sm mb-7">Free forever. No credit card required.</p>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <Input
                label="Full Name"
                type="text"
                value={form.name}
                onChange={set('name')}
                placeholder="Ada Okonkwo"
                leftIcon={<User size={15} />}
                error={errors.name}
                autoComplete="name"
              />
              <Input
                label="Email Address"
                type="email"
                value={form.email}
                onChange={set('email')}
                placeholder="you@example.com"
                leftIcon={<Mail size={15} />}
                error={errors.email}
                autoComplete="email"
              />
              <div>
                <Input
                  label="Password"
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={set('password')}
                  placeholder="Create a strong password"
                  leftIcon={<Lock size={15} />}
                  rightIcon={
                    <button type="button" onClick={() => setShowPass(v => !v)}>
                      {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  }
                  error={errors.password}
                  autoComplete="new-password"
                />
                {form.password && (
                  <div className="mt-2 space-y-1">
                    {REQUIREMENTS.map(r => (
                      <div key={r.label} className={`flex items-center gap-1.5 text-xs ${r.test(form.password) ? 'text-green-600' : 'text-gray-400'}`}>
                        <CheckCircle size={11} />
                        {r.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <Input
                label="Confirm Password"
                type={showPass ? 'text' : 'password'}
                value={form.confirm}
                onChange={set('confirm')}
                placeholder="Repeat your password"
                leftIcon={<Lock size={15} />}
                error={errors.confirm}
                autoComplete="new-password"
              />

              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={e => setAgree(e.target.checked)}
                  className="accent-primary mt-0.5"
                />
                <span className="text-xs text-gray-500">
                  I agree to the{' '}
                  <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link>
                  {' '}and{' '}
                  <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                </span>
              </label>
              {errors.agree && <p className="text-xs text-red-500">{errors.agree}</p>}

              <Button type="submit" fullWidth size="lg" loading={isLoading}>
                Create Free Account
              </Button>
            </form>

            <div className="flex items-center gap-2 mt-5 p-3 bg-gray-50 rounded-xl">
              <ShieldCheck size={14} className="text-primary flex-shrink-0" />
              <p className="text-xs text-gray-500">Your data is encrypted and never sold to third parties.</p>
            </div>

            <p className="text-center text-sm text-gray-500 mt-5">
              Already have an account?{' '}
              <Link to="/login" className="text-primary font-semibold hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
