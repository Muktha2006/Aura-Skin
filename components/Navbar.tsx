'use client';

import Link from 'next/link';
import { ShoppingBag, User, Sparkles, Menu, X, LogIn } from 'lucide-react';
import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { User as SupabaseUser } from '@supabase/supabase-js';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-3xl font-luxury tracking-tighter text-[#d4af37]">
              Aura Skin
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/shop" className="text-sm font-medium hover:text-[#d4af37] transition-colors">SHOP</Link>
            <Link href="/analysis" className="text-sm font-medium hover:text-[#d4af37] transition-colors flex items-center gap-1">
              <Sparkles className="w-4 h-4" /> AI ANALYSIS
            </Link>
            {user && <Link href="/orders" className="text-sm font-medium hover:text-[#d4af37] transition-colors">ORDERS</Link>}
          </div>

          <div className="hidden md:flex items-center space-x-5">
            <Link href="/cart" className="p-2 hover:bg-pink-50 rounded-full transition-colors relative">
              <ShoppingBag className="w-5 h-5" />
            </Link>
            {user ? (
              <Link href="/profile" className="p-2 hover:bg-pink-50 rounded-full transition-colors">
                <User className="w-5 h-5" />
              </Link>
            ) : (
              <Link href="/login" className="btn-premium !py-2 !px-4 flex items-center gap-2">
                <LogIn className="w-4 h-4" /> Login
              </Link>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-pink-50 px-4 pt-2 pb-6 space-y-4">
          <Link href="/shop" className="block text-lg font-medium">Shop</Link>
          <Link href="/analysis" className="block text-lg font-medium">AI Analysis</Link>
          {user && <Link href="/orders" className="block text-lg font-medium">Orders</Link>}
          <div className="flex flex-col gap-4 pt-4">
            <Link href="/cart" className="flex items-center gap-2"><ShoppingBag /> Cart</Link>
            {user ? (
              <Link href="/profile" className="flex items-center gap-2"><User /> Profile</Link>
            ) : (
              <Link href="/login" className="flex items-center gap-2"><LogIn /> Login</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
