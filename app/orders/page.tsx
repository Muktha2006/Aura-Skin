'use client';

import Navbar from '@/components/Navbar';
import { Package, Truck, CheckCircle2, Clock, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Tables } from '@/database.types';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Tables<'orders'>[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchOrders() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) setOrders(data);
      setLoading(false);
    }
    fetchOrders();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'shipped': return <Truck className="w-5 h-5 text-blue-500" />;
      case 'out_for_delivery': return <Truck className="w-5 h-5 text-orange-500" />;
      default: return <Clock className="w-5 h-5 text-[#d4af37]" />;
    }
  };

  if (loading) return <div className="min-h-screen bg-[#fdf5f2] flex items-center justify-center">Loading...</div>;

  return (
    <main className="min-h-screen bg-[#fdf5f2] pt-28 pb-20">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-4xl font-luxury mb-12">Your Orders</h1>

        {orders.length === 0 ? (
          <div className="card-premium text-center py-20">
            <Package className="w-16 h-16 text-pink-100 mx-auto mb-4" />
            <h2 className="text-2xl font-luxury">No orders yet</h2>
            <p className="text-gray-500 mt-2">Your beauty journey starts with your first order.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <div key={order.id} className="card-premium space-y-6">
                <div className="flex flex-col md:flex-row justify-between gap-4 pb-6 border-b border-pink-50">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Order ID</p>
                    <p className="font-mono text-sm">{order.id.slice(0, 8).toUpperCase()}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Date</p>
                    <p className="text-sm">{new Date(order.created_at || '').toLocaleDateString()}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total</p>
                    <p className="text-sm font-bold">${order.total_amount.toFixed(2)}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Status</p>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(order.status || '')}
                      <span className="text-sm font-bold capitalize">{order.status?.replace('_', ' ')}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400">Items</h4>
                    <div className="space-y-3">
                      {(order.items as any[]).map((item, i) => (
                        <div key={i} className="flex justify-between text-sm">
                          <span>{item.products.name} x{item.quantity}</span>
                          <span className="text-gray-500">${(item.products.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400">Delivery Details</h4>
                    <div className="p-4 bg-gray-50 rounded-2xl space-y-3">
                      <div className="flex items-center gap-3 text-sm">
                        <Truck className="w-4 h-4 text-gray-400" />
                        <span>{order.delivery_partner}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span>{order.delivery_phone}</span>
                      </div>
                      <div className="pt-2 text-xs text-gray-400 italic">
                        * Partner will call for availability before delivery
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
