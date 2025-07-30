'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase-client';

export default function RegisterPage() {
  const [form, setForm] = useState({
    email: '',
    password: '',
    full_name: '',
    company_name: '',
    role: '',
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegister = async () => {
    setIsLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    const { data: signupData, error: signupError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
    });

    if (signupError || !signupData.user) {
      setErrorMsg(signupError?.message || 'Registration failed');
      setIsLoading(false);
      return;
    }

    const userId = signupData.user.id;

    // Insert profile
    const { error: profileError } = await supabase.from('profiles').insert([
      {
        id: userId,
        full_name: form.full_name,
        company_name: form.company_name,
        role: form.role,
      },
    ]);

    if (profileError) {
      setErrorMsg(profileError.message);
      setIsLoading(false);
      return;
    }

    setSuccessMsg('✅ Registered! Please check your email to confirm your account.');
    setTimeout(() => router.push('/login'), 4000);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100 flex items-center justify-center px-6">
      <div className="w-full max-w-6xl flex shadow-2xl rounded-xl overflow-hidden border border-blue-100 bg-white">
        {/* Left Panel */}
        <div className="hidden lg:flex w-1/2 bg-blue-800 text-white flex-col justify-center items-center px-12 py-20">
          <h1 className="text-5xl font-extrabold mb-4 tracking-tight">LedgerMatch.ai</h1>
          <p className="text-xl text-blue-100 leading-relaxed text-center">
            Onboard your business.<br /> Upload. Match. Reconcile.
          </p>
        </div>

        {/* Right Panel */}
        <div className="w-full lg:w-1/2 p-12 flex flex-col justify-center">
          <h2 className="text-4xl font-bold text-blue-900 mb-10 text-center">Create an Account</h2>

          {errorMsg && (
            <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded mb-6 text-lg text-center">
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div className="bg-green-100 border border-green-300 text-green-700 px-4 py-3 rounded mb-6 text-lg text-center">
              {successMsg}
            </div>
          )}

          <div className="space-y-6">
            {['email', 'password', 'full_name', 'company_name', 'role'].map((field) => (
              <div key={field}>
                <label className="block text-lg font-medium text-gray-700 mb-2 capitalize">
                  {field.replace('_', ' ')}
                </label>
                <input
                  type={field === 'password' ? 'password' : 'text'}
                  name={field}
                  value={(form as any)[field]}
                  onChange={handleChange}
                  className="w-full px-5 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900 bg-white"
                  placeholder={field === 'email' ? 'you@example.com' : ''}
                />
              </div>
            ))}

            <button
              onClick={handleRegister}
              disabled={isLoading}
              className={`w-full px-5 py-4 rounded-lg text-lg font-semibold text-white transition ${
                isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {isLoading ? 'Registering...' : 'Register'}
            </button>
          </div>

          <p className="text-sm text-center text-gray-500 mt-10">
            Already have an account? <a href="/login" className="text-blue-600 hover:underline">Log in</a>
          </p>
        </div>
      </div>
    </div>
  );
}
