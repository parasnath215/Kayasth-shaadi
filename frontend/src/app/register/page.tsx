'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';

export default function Register() {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const login = useAuthStore(state => state.login);
  const router = useRouter();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === '1234') {
      login({ id: '1', phone, isVerified: true }, 'fake-token');
      router.push('/onboarding');
    } else {
      alert("Invalid OTP! Try 1234");
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
            Create Profile Free
          </h2>
          <p className="mt-2 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-crimson-600 hover:text-crimson-500">
              Sign in
            </Link>
          </p>
        </div>
        
        {step === 1 ? (
          <form className="mt-8 space-y-6" onSubmit={handleRegister}>
            <div className="rounded-md shadow-sm -space-y-px">
              <div>
                <label className="sr-only">Phone Number</label>
                <input
                  type="tel"
                  required
                  className="appearance-none rounded-none relative block w-full px-3 py-3 border border-slate-300 placeholder-slate-500 text-slate-900 rounded-t-md focus:outline-none focus:ring-crimson-500 focus:border-crimson-500 focus:z-10 sm:text-sm"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                />
              </div>
              <div>
                <label className="sr-only">Password</label>
                <input
                  type="password"
                  required
                  className="appearance-none rounded-none relative block w-full px-3 py-3 border border-slate-300 placeholder-slate-500 text-slate-900 rounded-b-md focus:outline-none focus:ring-crimson-500 focus:border-crimson-500 focus:z-10 sm:text-sm"
                  placeholder="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-3 px-4 outline-none border border-transparent text-sm font-medium rounded-md text-slate-900 bg-gold-500 hover:bg-gold-600 focus:ring-2 focus:ring-offset-2 focus:ring-gold-500 shadow-md transition-all"
              >
                Get OTP
              </button>
            </div>
          </form>
        ) : (
          <form className="mt-8 space-y-6" onSubmit={handleVerify}>
            <div>
              <p className="text-sm text-center text-slate-600 mb-4">We've sent an OTP to {phone}</p>
              <label className="sr-only">Enter OTP</label>
              <input
                type="text"
                required
                className="appearance-none relative block w-full px-3 py-3 border border-slate-300 placeholder-slate-500 text-slate-900 rounded-md focus:outline-none focus:ring-crimson-500 focus:border-crimson-500 focus:z-10 sm:text-sm text-center uppercase tracking-widest text-lg"
                placeholder="1234"
                value={otp}
                onChange={e => setOtp(e.target.value)}
              />
            </div>

            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-3 px-4 outline-none border border-transparent text-sm font-medium rounded-md text-white bg-crimson-700 hover:bg-crimson-800 shadow-md transition-all"
              >
                Verify & Continue
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
