
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import AiAssistant from './components/AiAssistant';
import { PRODUCTS } from './constants';
import { Product, CartItem } from './types';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const updateQuantity = useCallback((id: number, delta: number) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  }, []);

  const removeFromCart = useCallback((id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  }, []);

  const filteredProducts = PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.nameBn.includes(searchQuery)
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAssistant={() => setIsAssistantOpen(true)}
      />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-600 to-green-800 text-white py-20 px-4 overflow-hidden relative">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
            <div className="max-w-2xl text-center md:text-left">
              <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
                আপনার পছন্দের তাজা সবজি <br/> <span className="text-green-300">এখন আপনার দরজায়!</span>
              </h2>
              <p className="text-xl text-green-50 mb-8 font-medium">
                সরাসরি কৃষক থেকে সংগৃহীত বিষমুক্ত এবং সেরা মানের পণ্য। 
                প্রতিদিন তাজা সবজি ডেলিভারি দিচ্ছে নাহারশপ।
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a href="#products" className="bg-white text-green-700 px-8 py-4 rounded-2xl font-bold shadow-xl hover:bg-green-50 transition-colors">
                  এখনই কিনুন (Shop Now)
                </a>
                <button 
                  onClick={() => setIsAssistantOpen(true)}
                  className="bg-green-700 border-2 border-green-500 px-8 py-4 rounded-2xl font-bold shadow-xl hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                >
                  সহকারী এআই (AI Help)
                </button>
              </div>
            </div>
            <div className="hidden lg:block w-1/3">
              <div className="w-full h-80 bg-green-500/30 rounded-[40px] backdrop-blur-xl border border-white/20 flex items-center justify-center text-8xl shadow-inner">
                🥗
              </div>
            </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-green-400 rounded-full blur-3xl opacity-20"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-green-300 rounded-full blur-3xl opacity-20"></div>
        </section>

        {/* Search & Filters */}
        <section className="max-w-7xl mx-auto px-4 py-12" id="products">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">আজকের তাজা সবজি</h2>
              <p className="text-gray-500">আপনার প্রয়োজনীয় পণ্যটি খুঁজে নিন</p>
            </div>
            <div className="relative w-full max-w-md">
              <input 
                type="text" 
                placeholder="সবজি খুঁজুন... (Search veggies)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all pl-12"
              />
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart} 
                />
              ))
            ) : (
              <div className="col-span-full py-20 text-center">
                <p className="text-gray-400 text-lg italic">দুঃখিত, কোনো সবজি খুঁজে পাওয়া যায়নি।</p>
              </div>
            )}
          </div>
        </section>

        {/* Info Sections */}
        <section className="bg-white py-20 px-4" id="about">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="text-green-600 font-bold tracking-widest uppercase text-sm">আমাদের সম্পর্কে</span>
              <h2 className="text-4xl font-bold text-gray-900 leading-tight">কেন নাহারশপ থেকে কিনবেন?</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                নাহারশপ একটি বিশ্বস্ত সবজি বাজার যেখানে আমরা প্রতিদিন সরাসরি চাষীদের কাছ থেকে সংগ্রহ করি। আমাদের লক্ষ্য হচ্ছে সঠিক দামে সতেজ ও রাসায়নিক মুক্ত সবজি পৌঁছে দেওয়া।
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-2 rounded-lg text-green-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  </div>
                  <div>
                    <h4 className="font-bold">১০০% তাজা পণ্য</h4>
                    <p className="text-sm text-gray-500">প্রতিদিন ভোরে সংগৃহীত সেরা মানের সবজি।</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-2 rounded-lg text-green-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                  </div>
                  <div>
                    <h4 className="font-bold">সাশ্রয়ী মূল্য</h4>
                    <p className="text-sm text-gray-500">কোন মধ্যস্বত্বভোগী নেই, তাই সরাসরি কম দামে।</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/seed/farm1/300/400" alt="Farm" className="rounded-3xl shadow-lg mt-8" />
              <img src="https://picsum.photos/seed/farm2/300/400" alt="Fresh" className="rounded-3xl shadow-lg" />
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="bg-gray-50 py-20 px-4" id="contact">
          <div className="max-w-7xl mx-auto bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/2 p-12 bg-green-600 text-white">
              <h2 className="text-3xl font-bold mb-8">যোগাযোগ করুন</h2>
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <div>
                    <p className="text-green-200 text-sm uppercase font-bold">ঠিকানা</p>
                    <p className="text-lg">সাভার, ঢাকা, বাংলাদেশ</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </div>
                  <div>
                    <p className="text-green-200 text-sm uppercase font-bold">ফোন</p>
                    <p className="text-lg">+৮৮০ ১৭১২-৩৪৫৬৭৮</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  </div>
                  <div>
                    <p className="text-green-200 text-sm uppercase font-bold">ইমেইল</p>
                    <p className="text-lg">support@nahanshop.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 p-12">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">আপনার নাম</label>
                  <input type="text" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-green-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">আপনার মেসেজ</label>
                  <textarea rows={4} className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-green-500 outline-none"></textarea>
                </div>
                <button className="w-full py-4 bg-green-600 text-white font-bold rounded-2xl shadow-lg hover:bg-green-700 transition-colors">
                  মেসেজ পাঠান
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-12 px-4 border-t border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🥦</span>
            <span className="text-2xl font-bold text-white">Nahanshop</span>
          </div>
          <p>© ২০২৬ নাহারশপ | সর্বস্বত্ব সংরক্ষিত।</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </footer>

      {/* Overlays */}
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />
      <AiAssistant 
        isOpen={isAssistantOpen} 
        onClose={() => setIsAssistantOpen(false)} 
      />

      {/* Float Action Button for AI (Mobile) */}
      <button 
        onClick={() => setIsAssistantOpen(true)}
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-green-600 text-white rounded-full shadow-2xl flex items-center justify-center z-50 animate-bounce"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
      </button>
    </div>
  );
};

export default App;
