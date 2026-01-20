'use client';

import Navbar from '@/components/Navbar';
import { CreditCard, MapPin, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Tables } from '@/database.types';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/login');
        return;
      }

      const [cartRes, profileRes] = await Promise.all([
        supabase.from('cart_items').select('*, products(*)').eq('user_id', user.id),
        supabase.from('profiles').select('*').eq('id', user.id).single()
      ]);

      if (cartRes.data) setCartItems(cartRes.data);
      if (profileRes.data) setProfile(profileRes.data);
      setLoading(false);
    }
    loadData();
  }, []);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.products.price * item.quantity), 0);
  const total = subtotal * 1.08;

  const placeOrder = async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    
    const { data: order, error } = await supabase.from('orders').insert({
      user_id: user?.id,
      total_amount: total,
      shipping_address: profile?.addresses?.[0] || { street: '123 Beauty Lane', city: 'Beverly Hills', state: 'CA', zip: '90210', country: 'USA' },
      items: cartItems,
      payment_status: 'paid',
      delivery_partner: 'FedEx Beauty Express',
      delivery_phone: '+1 (800) 463-3339'
    }).select().single();

    if (!error) {
      // Clear cart
      await supabase.from('cart_items').delete().eq('user_id', user?.id);
      setStep(3);
    }
    setLoading(false);
  };

  if (loading && step !== 3) return <div className="min-h-screen bg-[#fdf5f2] flex items-center justify-center">Loading...</div>;

  return (
    <main className="min-h-screen bg-[#fdf5f2] pt-28 pb-20">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex justify-between mb-12">
          <h1 className="text-4xl font-luxury">Checkout</h1>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <ShieldCheck className="w-4 h-4" /> Secure Transaction
          </div>
        </div>

        {step === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div className="card-premium">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 bg-[#d4af37] text-white rounded-full flex items-center justify-center font-bold">1</div>
                  <h3 className="text-xl font-luxury">Shipping Address</h3>
                </div>
                {profile?.addresses?.length > 0 ? (
                  <div className="p-4 border border-[#d4af37] bg-[#d4af37]/5 rounded-2xl">
                    <p className="font-bold">{profile.full_name}</p>
                    <p className="text-sm text-gray-600">{profile.addresses[0].street}</p>
                    <p className="text-sm text-gray-600">{profile.addresses[0].city}, {profile.addresses[0].state} {profile.addresses[0].zip}</p>
                  </div>
                ) : (
                  <div className="p-8 border-2 border-dashed border-pink-100 rounded-2xl text-center text-gray-400">
                    No address found. Please add one in your profile.
                  </div>
                )}
                <button onClick={() => setStep(2)} className="mt-6 btn-gold w-full">Continue to Payment</button>
              </div>
            </div>
            <div className="lg:col-span-1">
              <div className="card-premium space-y-4">
                <h3 className="font-luxury text-lg">Summary</h3>
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-500">{item.products.name} x{item.quantity}</span>
                    <span>${(item.products.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="pt-4 border-t border-pink-50 flex justify-between font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div className="card-premium">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 bg-[#d4af37] text-white rounded-full flex items-center justify-center font-bold">2</div>
                  <h3 className="text-xl font-luxury">Payment Method</h3>
                </div>
                <div className="space-y-4">
                  <div className="p-4 border border-[#d4af37] bg-[#d4af37]/5 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <CreditCard className="w-6 h-6 text-[#d4af37]" />
                      <div>
                        <p className="font-bold">Credit Card</p>
                        <p className="text-xs text-gray-500">Ending in 4242</p>
                      </div>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-[#d4af37]" />
                  </div>
                  <div className="p-4 border border-pink-100 rounded-2xl flex items-center gap-4 opacity-50 cursor-not-allowed">
                    <div className="w-6 h-6 bg-gray-100 rounded" />
                    <p className="font-medium">PayPal</p>
                  </div>
                </div>
                <button onClick={placeOrder} disabled={loading} className="mt-8 btn-gold w-full py-4 text-lg">
                  {loading ? 'Processing...' : `Pay $${total.toFixed(2)}`}
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="max-w-2xl mx-auto text-center space-y-8 py-12">
            <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-12 h-12 text-green-500" />
            </div>
            <div className="space-y-2">
              <h2 className="text-4xl font-luxury">Order Confirmed!</h2>
              <p className="text-gray-500">Thank you for your purchase. Your beauty routine is on its way.</p>
            </div>
            <div className="card-premium text-left space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold uppercase tracking-widest text-gray-400">Delivery Partner</span>
                <span className="font-medium">FedEx Beauty Express</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold uppercase tracking-widest text-gray-400">Estimated Delivery</span>
                <span className="font-medium">2-3 Business Days</span>
              </div>
            </div>
            <div className="flex gap-4">
              <Link href="/orders" className="flex-1 btn-gold">Track Order</Link>
              <Link href="/shop" className="flex-1 btn-premium">Continue Shopping</Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
