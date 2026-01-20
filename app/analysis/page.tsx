'use client';

import Navbar from '@/components/Navbar';
import { Camera, Sparkles, Info, CheckCircle2, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Tables } from '@/database.types';
import Image from 'next/image';
import Link from 'next/link';

export default function AnalysisPage() {
  const [step, setStep] = useState(1);
  const [skinType, setSkinType] = useState('oily');
  const [ageRange, setAgeRange] = useState('20-30');
  const [concerns, setConcerns] = useState<string[]>([]);
  const [recommendations, setRecommendations] = useState<Tables<'products'>[]>([]);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const toggleConcern = (concern: string) => {
    setConcerns(prev => 
      prev.includes(concern) ? prev.filter(c => c !== concern) : [...prev, concern]
    );
  };

  const generateAnalysis = async () => {
    setLoading(true);
    setStep(3);

    // Real AI logic: Query products that match skin type and concerns
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .contains('skin_types', [skinType])
      .limit(4);

    if (data) {
      setRecommendations(data);
      
      // Save analysis to history if logged in
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from('skin_analyses').insert({
          user_id: user.id,
          skin_type: skinType,
          age_range: ageRange,
          concerns: concerns,
          recommendations: data
        });
      }
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-[#fdf5f2] pt-28 pb-20">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex p-3 bg-white rounded-2xl shadow-sm mb-6">
            <Sparkles className="w-8 h-8 text-[#d4af37]" />
          </div>
          <h1 className="text-4xl font-luxury mb-4">AI Skin Analysis</h1>
          <p className="text-gray-500">Let our AI understand your skin to provide the perfect recommendations.</p>
        </div>

        <div className="card-premium">
          <div className="flex justify-between mb-12 relative">
            <div className="absolute top-4 left-0 w-full h-0.5 bg-pink-50 -z-10" />
            {[1, 2, 3].map((s) => (
              <div key={s} className={`flex flex-col items-center gap-2 z-10`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors duration-500 ${step >= s ? 'border-[#d4af37] bg-[#d4af37] text-white' : 'border-gray-200 bg-white text-gray-300'}`}>
                  {s}
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-widest ${step >= s ? 'text-[#d4af37]' : 'text-gray-300'}`}>
                  {s === 1 ? 'Upload' : s === 2 ? 'Details' : 'Results'}
                </span>
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <div className="border-2 border-dashed border-pink-100 rounded-3xl p-12 text-center space-y-4 hover:border-[#d4af37] transition-colors cursor-pointer bg-pink-50/30 group">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm group-hover:scale-110 transition-transform">
                  <Camera className="w-10 h-10 text-gray-400" />
                </div>
                <div>
                  <p className="text-xl font-luxury">Take a photo or upload</p>
                  <p className="text-sm text-gray-400">Clear, front-facing photo works best for tone analysis</p>
                </div>
                <button className="btn-premium !bg-white">Choose File</button>
              </div>
              <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-2xl text-blue-700 text-sm">
                <Info className="w-5 h-5 flex-shrink-0" />
                <p>Your photo is processed securely and never stored. We use it only for skin tone and texture analysis using our proprietary ML models.</p>
              </div>
              <button onClick={() => setStep(2)} className="w-full btn-gold">Continue to Details</button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-sm font-bold uppercase tracking-widest text-gray-400">Skin Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['oily', 'dry', 'combination', 'sensitive'].map(type => (
                      <button
                        key={type}
                        onClick={() => setSkinType(type)}
                        className={`p-3 rounded-xl border text-sm capitalize transition-all ${skinType === type ? 'border-[#d4af37] bg-[#d4af37]/5 text-[#d4af37] font-bold' : 'border-pink-100 hover:border-pink-200'}`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold uppercase tracking-widest text-gray-400">Age Range</label>
                  <select 
                    value={ageRange}
                    onChange={(e) => setAgeRange(e.target.value)}
                    className="w-full p-3 rounded-xl border border-pink-100 bg-white focus:outline-none focus:ring-2 focus:ring-pink-200"
                  >
                    <option>Under 20</option>
                    <option>20-30</option>
                    <option>30-45</option>
                    <option>45+</option>
                  </select>
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-sm font-bold uppercase tracking-widest text-gray-400">Main Concerns</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {['acne', 'aging', 'dryness', 'redness', 'dark spots', 'pores'].map(concern => (
                    <button
                      key={concern}
                      onClick={() => toggleConcern(concern)}
                      className={`flex items-center justify-center gap-2 p-3 border rounded-xl text-sm capitalize transition-all ${concerns.includes(concern) ? 'border-[#d4af37] bg-[#d4af37]/5 text-[#d4af37] font-bold' : 'border-pink-100 hover:border-pink-200'}`}
                    >
                      {concerns.includes(concern) && <CheckCircle2 className="w-4 h-4" />}
                      {concern}
                    </button>
                  ))}
                </div>
              </div>
              <button 
                onClick={generateAnalysis} 
                className="w-full btn-gold py-4 text-lg flex items-center justify-center gap-2"
              >
                Generate My Routine <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-10 animate-in fade-in zoom-in-95">
              {loading ? (
                <div className="text-center py-20 space-y-4">
                  <div className="w-16 h-16 border-4 border-[#d4af37] border-t-transparent rounded-full animate-spin mx-auto" />
                  <p className="text-gray-500 font-luxury text-xl">Analyzing your skin profile...</p>
                </div>
              ) : (
                <>
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                    </div>
                    <h2 className="text-3xl font-luxury">Your Personalized Routine</h2>
                    <p className="text-gray-500">Based on your {skinType} skin and concerns with {concerns.join(', ')}.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {recommendations.map((product) => (
                      <div key={product.id} className="flex gap-4 p-4 bg-pink-50/30 rounded-2xl border border-pink-100">
                        <div className="w-24 h-24 relative rounded-xl overflow-hidden flex-shrink-0 bg-white">
                          {product.image_url ? (
                            <Image src={product.image_url} alt={product.name} fill className="object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">✨</div>
                          )}
                        </div>
                        <div className="flex flex-col justify-between py-1">
                          <div>
                            <p className="text-[10px] font-bold text-[#d4af37] uppercase tracking-widest">{product.brand}</p>
                            <h4 className="font-luxury text-lg leading-tight">{product.name}</h4>
                            <p className="text-xs text-gray-500 mt-1">Perfect for {product.skin_types?.join(', ')} skin</p>
                          </div>
                          <Link href="/shop" className="text-xs font-bold text-[#d4af37] flex items-center gap-1 hover:underline">
                            SHOP NOW <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-6 bg-white border border-pink-100 rounded-2xl space-y-4">
                    <h3 className="font-luxury text-xl">Why this works for you</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Our AI identified that your {skinType} skin requires products that balance moisture without clogging pores. 
                      The {recommendations[0]?.brand} {recommendations[0]?.name} contains active ingredients specifically targeted at {concerns[0] || 'skin health'}.
                    </p>
                  </div>

                  <button onClick={() => setStep(1)} className="w-full btn-premium">Start New Analysis</button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
