'use client';

import Navbar from '@/components/Navbar';
import { Search, Filter, Star, ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Tables } from '@/database.types';
import Image from 'next/image';

export default function ShopPage() {
  const [products, setProducts] = useState<Tables<'products'>[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const supabase = createClient();

  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) setProducts(data);
      setLoading(false);
    }
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.brand.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = async (productId: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }

    const { error } = await supabase.from('cart_items').upsert({
      user_id: user.id,
      product_id: productId,
      quantity: 1
    }, { onConflict: 'user_id,product_id' });

    if (error) {
      console.error('Error adding to cart:', error);
    } else {
      alert('Added to cart!');
    }
  };

  return (
    <main className="min-h-screen bg-[#fdf5f2] pt-28 pb-20">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-luxury mb-2">The Collection</h1>
            <p className="text-gray-500">Premium beauty essentials for every skin type</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search products..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2 rounded-full border border-pink-100 bg-white focus:outline-none focus:ring-2 focus:ring-pink-200 w-64"
              />
            </div>
            <button className="p-2 bg-white border border-pink-100 rounded-full hover:bg-pink-50 transition-colors">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="card-premium animate-pulse h-96 bg-white/50" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="card-premium group flex flex-col">
                <div className="relative aspect-square bg-pink-50 rounded-xl mb-6 overflow-hidden">
                  {product.image_url ? (
                    <Image 
                      src={product.image_url} 
                      alt={product.name} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">✨</div>
                  )}
                </div>
                <div className="space-y-2 flex-grow">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-[#d4af37] font-bold uppercase tracking-widest">{product.brand}</p>
                      <h3 className="text-xl font-luxury">{product.name}</h3>
                      <p className="text-xs text-gray-400 mt-1">{product.category}</p>
                    </div>
                    <p className="text-lg font-medium">${product.price}</p>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{product.rating}</span>
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-2 font-light">{product.description}</p>
                </div>
                <button 
                  onClick={() => addToCart(product.id)}
                  className="w-full mt-6 btn-premium !py-2 hover:bg-[#d4af37] hover:text-white hover:border-[#d4af37] flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
