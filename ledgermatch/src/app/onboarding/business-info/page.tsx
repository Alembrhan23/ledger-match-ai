'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase-client'

export default function BusinessInfoPage() {
  const router = useRouter()

  const [form, setForm] = useState({
    name: '',
    industry: '',
    ein: '',
    address: '',
    city: 'Denver',
    contactEmail: '',
  })

  const [userId, setUserId] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const isComplete = form.name && form.industry && form.ein && form.address && form.contactEmail

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) setUserId(user.id)
    }
    fetchUser()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleNext = async () => {
    if (!isComplete || !userId) return
    setLoading(true)

    const { error } = await supabase.from('businesses').insert({
      user_id: userId,
      name: form.name,
      industry: form.industry,
      ein: form.ein,
      address: form.address,
      city: form.city,
      contact_email: form.contactEmail,
    })

    setLoading(false)

    if (error) {
      alert('❌ Error saving business: ' + error.message)
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Business Information</h1>

        <div className="space-y-4">
          {[
            { name: 'name', label: 'Business Name', placeholder: 'e.g. Denver Donuts LLC' },
            { name: 'industry', label: 'Industry', placeholder: 'e.g. Food & Beverage' },
            { name: 'ein', label: 'EIN (Tax ID)', placeholder: 'e.g. 12-3456789' },
            { name: 'address', label: 'Business Address', placeholder: 'e.g. 123 Main St' },
            { name: 'contactEmail', label: 'Contact Email', placeholder: 'you@business.com' }
          ].map(({ name, label, placeholder }) => (
            <div key={name}>
              <label className="block text-sm font-medium text-gray-700">{label}</label>
              <input
                type={name === 'contactEmail' ? 'email' : 'text'}
                name={name}
                value={(form as any)[name]}
                onChange={handleChange}
                placeholder={placeholder}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 bg-white text-gray-900 shadow-sm focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium text-gray-700">City</label>
            <select
              name="city"
              value={form.city}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 bg-white text-gray-900 shadow-sm focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="Denver">Denver</option>
              <option value="Aurora">Aurora</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleNext}
          disabled={!isComplete || loading}
          className={`mt-6 w-full py-3 rounded-md font-semibold text-white transition ${
            isComplete && !loading ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          {loading ? 'Saving...' : 'Continue'}
        </button>
      </div>
    </div>
  )
}
