import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { Sparkles, ArrowRight, Star, ShieldCheck, Zap } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-pink-100 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-beige-100 rounded-full blur-3xl opacity-50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 border border-pink-100 mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-[#d4af37]" />
            <span className="text-xs font-semibold tracking-widest uppercase">AI-Powered Beauty Intelligence</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-luxury mb-6 leading-tight text-[#4a4a4a]">
            Reveal Your <br />
            <span className="italic text-[#d4af37]">Natural Radiance</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Experience the future of skincare. Our AI analyzes your unique skin profile to curate a personalized beauty regimen just for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/analysis" className="btn-gold flex items-center justify-center gap-2 group">
              Start AI Analysis <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/shop" className="btn-premium flex items-center justify-center">
              Explore Shop
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-[#d4af37]" />
              </div>
              <h3 className="text-xl font-luxury">Instant Analysis</h3>
              <p className="text-gray-500 font-light">Upload a photo and get a detailed skin report in seconds using our advanced ML models.</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Star className="w-8 h-8 text-[#d4af37]" />
              </div>
              <h3 className="text-xl font-luxury">Curated Selection</h3>
              <p className="text-gray-500 font-light">Only the best products from premium brands, matched specifically to your skin tone and type.</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-8 h-8 text-[#d4af37]" />
              </div>
              <h3 className="text-xl font-luxury">Expert Backed</h3>
              <p className="text-gray-500 font-light">Our recommendation engine is built on dermatological principles for safe and effective results.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-[#fdf5f2]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-luxury mb-2">Shop by Category</h2>
              <p className="text-gray-500">Discover our premium collection</p>
            </div>
            <Link href="/shop" className="text-sm font-bold border-b-2 border-[#d4af37] pb-1">VIEW ALL</Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Skincare', 'Makeup', 'Serums', 'Sun Protection'].map((cat) => (
              <div key={cat} className="group relative aspect-[3/4] overflow-hidden rounded-3xl bg-white cursor-pointer">
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors z-10" />
                <div className="absolute bottom-6 left-6 z-20">
                  <h4 className="text-xl font-luxury text-white drop-shadow-md">{cat}</h4>
                </div>
                <div className="w-full h-full bg-pink-100 flex items-center justify-center text-pink-200">
                  {/* Placeholder for images */}
                  <Sparkles className="w-12 h-12 opacity-20" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-pink-50 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-luxury text-[#d4af37] mb-6">Aura Skin</h2>
          <div className="flex justify-center space-x-8 mb-8 text-sm font-medium text-gray-500">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms & Conditions</Link>
            <Link href="/contact">Contact Us</Link>
            <Link href="/support">Help & Support</Link>
          </div>
          <p className="text-xs text-gray-400">© 2024 Aura Skin. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
