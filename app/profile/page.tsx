'use client';

import Navbar from '@/components/Navbar';
import { User, Mail, Phone, MapPin, History, Heart, Settings, LogOut, Package } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { Tables } from '@/database.types';

export default function ProfilePage() {
  const [profile, setProfile] = useState<Tables<'profiles'> | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    async function getProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/login');
        return;
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (data) setProfile(data);
      setLoading(false);
    }
    getProfile();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  if (loading) return <div className="min-h-screen bg-[#fdf5f2] flex items-center justify-center">Loading...</div>;

  return (
    <main className="min-h-screen bg-[#fdf5f2] pt-28 pb-20">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <div className="card-premium text-center">
              <div className="w-24 h-24 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                👤
              </div>
              <h2 className="text-xl font-luxury">{profile?.full_name || 'User'}</h2>
              <p className="text-sm text-gray-400">Member since {new Date(profile?.created_at || '').getFullYear()}</p>
            </div>
            
            <div className="card-premium !p-2">
              <nav className="space-y-1">
                {[
                  { icon: User, label: 'Personal Info', active: true },
                  { icon: Package, label: 'My Orders', active: false, href: '/orders' },
                  { icon: History, label: 'AI History', active: false },
                  { icon: Heart, label: 'Wishlist', active: false },
                  { icon: Settings, label: 'Settings', active: false },
                ].map((item) => (
                  <button 
                    key={item.label}
                    onClick={() => item.href && router.push(item.href)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${item.active ? 'bg-pink-50 text-[#d4af37]' : 'hover:bg-gray-50 text-gray-500'}`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </button>
                ))}
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            <div className="card-premium">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-luxury">Personal Information</h3>
                <button className="text-sm font-bold text-[#d4af37]">EDIT PROFILE</button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">{profile?.full_name}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">{profile?.email}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Phone Number</label>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">{profile?.phone || 'Not provided'}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Age</label>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm">{profile?.age || 'Not provided'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-premium">
              <h3 className="text-2xl font-luxury mb-6">Saved Addresses</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(profile?.addresses as any[])?.map((addr, i) => (
                  <div key={i} className="p-4 border border-pink-100 rounded-2xl relative group">
                    <div className="absolute top-4 right-4 px-2 py-1 bg-pink-50 text-[10px] font-bold text-[#d4af37] rounded uppercase">{addr.label}</div>
                    <p className="font-medium mb-1">{profile?.full_name}</p>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {addr.street}<br />
                      {addr.city}, {addr.state} {addr.zip}<br />
                      {addr.country}
                    </p>
                  </div>
                ))}
                <button className="p-4 border-2 border-dashed border-pink-100 rounded-2xl flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-[#d4af37] hover:text-[#d4af37] transition-colors">
                  <MapPin className="w-6 h-6" />
                  <span className="text-sm font-medium">Add New Address</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
