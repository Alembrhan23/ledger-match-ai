'use client';

import { useEffect, useState, createContext, useContext } from 'react';
import { supabase } from '@/lib/supabase-client';
import type { User } from '@supabase/supabase-js';
import type { Database } from '@/lib/types/supabase'; // Your generated Supabase types

// Define the Profile type from your Supabase schema
type Profile = Database['public']['Tables']['profiles']['Row'];

interface UserContextType {
  sessionUser: User | null;
  profile: Profile | null;
  loading: boolean;
}

const UserContext = createContext<UserContextType>({
  sessionUser: null,
  profile: null,
  loading: true,
});

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [sessionUser, setSessionUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
  const getUserProfile = async () => {
    try {
      console.log('🔄 Fetching Supabase user...');
      setLoading(true);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) {
        console.error('❌ Supabase getUser error:', userError);
        setSessionUser(null);
        setProfile(null);
        return;
      }

      if (!user) {
        console.warn('⚠️ No user returned from supabase.auth.getUser()');
        setSessionUser(null);
        setProfile(null);
        return;
      }

      console.log('✅ Got user:', user);
      setSessionUser(user);

      console.log('🔄 Fetching profile for user ID:', user.id);
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (profileError) {
        console.error('❌ Error fetching profile:', profileError);
      } else {
        console.log('✅ Got profile data:', profileData);
        setProfile(profileData);
      }
    } catch (err) {
      console.error('🔥 Unexpected error in getUserProfile:', err);
    } finally {
      setLoading(false);
      console.log('🟢 Done loading');
    }
  };

  getUserProfile();
}, []);



  return (
    <UserContext.Provider value={{ sessionUser, profile, loading }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
