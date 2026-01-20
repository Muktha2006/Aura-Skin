'use client';

import Navbar from '@/components/Navbar';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Tables } from '@/database.types';
import Image from 'next/image';
import Link from 'next/link';

type CartItemWithProduct = Tables<'cart_items'> & {
  products: Tables<'products'>;
};

export default function CartPage() {
  const [items, setItems] = useState<CartItemWithProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    fetchCart();
  }, []);

  async function fetchCart() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('cart_items')
      .select('*, products(*)')
      .eq('user_id', user.id);

    if (data) setItems(data as any);
    setLoading(false);
  }

  const updateQuantity = async (id: string, delta: number) => {
    const item = items.find(i => i.id === id);
    if (!item) return;

    const newQty = Math.max(1, (item.quantity || 1) + delta);
    
    const { error } = await supabase
      .from('cart_items')
      .update({ quantity: newQty })
      .eq('id', id);

    if (!error) {
      setItems(items.map(i => i.id === id ? { ...i, quantity: newQty } : i));
    }
  };

  const removeItem = async (id: string) => {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('id', id);

    if (!error) {
      setItems(items.filter(i => i.id !== id));
    }
  };

  const subtotal = items.reduce((acc, item) => acc + (item.products.price * (item.quantity || 1)), 0);

  if (loading) return <div className="min-h-screen bg-[#fdf5f2] flex items-center justify-center">Loading...</div>;

  return (
    <main className="min-h-screen bg-[#fdf5f2] pt-28 pb-20">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-luxury mb-12">Your Shopping Bag</h1>

        {items.length === 0 ? (
          <div className="card-premium text-center py-20 space-y-6">
            <div className="w-20 h-20 bg-pink-50 rounded-full flex items-center justify-center mx-auto">
              <ShoppingBag className="w-10 h-10 text-pink-200" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-luxury">Your bag is empty</h2>
              <p className="text-gray-500">Looks like you haven't added anything yet.</p>
            </div>
            <Link href="/shop" className="btn-gold inline-flex items-center gap-2">
              Start Shopping <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              {items.map((item) => (
                <div key={item.id} className="card-premium flex gap-6">
                  <div className="w-32 h-32 relative rounded-xl overflow-hidden bg-pink-50 flex-shrink-0">
                    {item.products.image_url ? (
                      <Image src={item.products.image_url} alt={item.products.name} fill className="object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl">✨</div>
                    )}
                  </div>
                  <div className="flex-grow flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-bold text-[#d4af37] uppercase tracking-widest">{item.products.brand}</p>
                        <h3 className="text-xl font-luxury">{item.products.name}</h3>
                        <p className="text-sm text-gray-400">{item.products.category}</p>
                      </div>
                      <p className="text-lg font-medium">${item.products.price}</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4 bg-gray-50 rounded-full px-4 py-2">
                        <button onClick={() => updateQuantity(item.id, -1)} className="hover:text-[#d4af37]"><Minus className="w-4 h-4" /></button>
                        <span className="font-medium w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="hover:text-[#d4af37]"><Plus className="w-4 h-4" /></button>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="card-premium sticky top-32 space-y-6">
                <h3 className="text-xl font-luxury">Order Summary</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Shipping</span>
                    <span className="text-green-500 font-medium">FREE</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Tax</span>
                    <span>${(subtotal * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="pt-4 border-t border-pink-50 flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>${(subtotal * 1.08).toFixed(2)}</span>
                  </div>
                </div>
                <Link href="/checkout" className="w-full btn-gold flex items-center justify-center gap-2">
                  Checkout <ArrowRight className="w-4 h-4" />
                </Link>
                <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest">Secure Checkout Powered by Stripe</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
