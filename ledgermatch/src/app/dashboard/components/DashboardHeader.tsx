import { useUser } from '@/app/context/UserProvider'

export default function DashboardHeader() {
  const { profile, loading } = useUser()

  if (loading) return <p className="text-gray-500">Loading profile...</p>

  return (
    <div className="text-2xl font-semibold text-gray-800">
      Welcome back, <span className="text-blue-700">{profile?.full_name}</span>!
    </div>
  )
}
