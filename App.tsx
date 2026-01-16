
import React, { useState, useMemo } from 'react';
import { BUSINESSES, OFFERS } from './constants';
import { CategoryType } from './types';
import BusinessCard from './components/BusinessCard';
import ChatBot from './components/ChatBot';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBusinesses = useMemo(() => {
    return BUSINESSES.filter(b => {
      const matchesCategory = selectedCategory === 'All' || b.category === selectedCategory;
      const matchesSearch = b.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          b.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg text-white">
                <i className="fas fa-city"></i>
              </div>
              <span className="text-2xl font-black text-slate-900 tracking-tight">
                Baramati<span className="text-blue-600">Connect</span>
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
              <a href="#" className="hover:text-blue-600 transition-colors">Home</a>
              <a href="#offers" className="hover:text-blue-600 transition-colors">Local Offers</a>
              <a href="#directory" className="hover:text-blue-600 transition-colors">Directory</a>
              <a href="#ads" className="hover:text-blue-600 transition-colors">Advertise</a>
            </div>
            <div className="flex items-center gap-4">
              <button className="bg-slate-100 p-2 rounded-full text-slate-600 hover:bg-slate-200 transition-colors">
                <i className="fas fa-user-circle text-xl"></i>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden py-24 px-4">
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src="https://picsum.photos/seed/baramati/1920/1080" 
            alt="Baramati Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent z-10"></div>
        
        <div className="relative z-20 max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
              Everything in <br/>
              <span className="text-blue-500">Baramati</span>, at your fingertips.
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed">
              Find the best shops, malls, hotels, and exclusive local deals in your city. 
              The ultimate digital gateway for Baramati citizens.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-grow">
                <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                <input 
                  type="text" 
                  placeholder="Search for 'Grocery', 'Malls', 'Hotels'..."
                  className="w-full pl-12 pr-4 py-4 bg-white text-slate-900 rounded-2xl shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl">
                Explore Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Horizontal Scroll */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-extrabold text-slate-900">Browse Categories</h2>
            <button className="text-blue-600 font-semibold hover:underline text-sm">View All</button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            {['All', ...Object.values(CategoryType)].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as any)}
                className={`flex-shrink-0 px-6 py-3 rounded-2xl text-sm font-bold transition-all border ${
                  selectedCategory === cat 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200' 
                  : 'bg-slate-50 text-slate-600 border-slate-100 hover:bg-white hover:border-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Ad Banner - Advertisement Purpose */}
      <section id="ads" className="max-w-7xl mx-auto px-4 mb-16">
        <div className="bg-gradient-to-r from-orange-500 to-pink-600 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden group">
          <div className="relative z-10 md:w-2/3">
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 inline-block">
              Featured Advertisement
            </span>
            <h2 className="text-3xl md:text-4xl font-black mb-4">Grow Your Business in Baramati!</h2>
            <p className="text-orange-50 mb-8 text-lg">
              Want to reach thousands of local customers? Advertise your shop or service right here. 
              Starting from just ₹500/month.
            </p>
            <button className="bg-white text-orange-600 px-8 py-3 rounded-xl font-bold hover:bg-orange-50 transition-colors shadow-lg">
              Contact Us for Ad Space
            </button>
          </div>
          <div className="absolute right-0 bottom-0 top-0 w-1/3 hidden md:block opacity-20 group-hover:scale-110 transition-transform duration-700">
             <i className="fas fa-bullhorn text-[200px] -rotate-12"></i>
          </div>
        </div>
      </section>

      {/* Top Offers Section */}
      <section id="offers" className="max-w-7xl mx-auto px-4 mb-16">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center">
            <i className="fas fa-fire text-lg"></i>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Hottest Local Offers</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {OFFERS.map(offer => (
            <div key={offer.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex gap-6 items-center">
              <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 rounded-2xl overflow-hidden">
                <img src={offer.imageUrl} alt={offer.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">{offer.businessName}</span>
                <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-1">{offer.title}</h3>
                <p className="text-2xl font-black text-orange-500 mb-2">{offer.discount}</p>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-slate-500"><i className="far fa-clock mr-1"></i> {offer.expiry}</span>
                  <button className="text-blue-600 text-sm font-bold hover:underline">Claim Now <i className="fas fa-arrow-right ml-1"></i></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Directory Section */}
      <section id="directory" className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
              <i className="fas fa-list-ul text-lg"></i>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900">City Directory</h2>
          </div>
          <p className="text-slate-500 text-sm font-medium">
            Showing {filteredBusinesses.length} places
          </p>
        </div>
        
        {filteredBusinesses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBusinesses.map(business => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
            <i className="fas fa-search text-4xl text-slate-300 mb-4"></i>
            <h3 className="text-xl font-bold text-slate-800 mb-2">No results found</h3>
            <p className="text-slate-500">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </section>

      {/* AI Chatbot */}
      <ChatBot />

      {/* Footer */}
      <footer className="mt-24 bg-white border-t border-slate-200 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-blue-600 p-2 rounded-lg text-white">
                  <i className="fas fa-city"></i>
                </div>
                <span className="text-xl font-black text-slate-900">BaramatiConnect</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                The most comprehensive digital directory and advertising platform for the vibrant city of Baramati. 
                Connecting businesses with customers every day.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-sm text-slate-600">
                <li><a href="#" className="hover:text-blue-600 transition-colors">About Baramati</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Join as Merchant</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Pricing Plans</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Contact Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Popular Areas</h4>
              <ul className="space-y-4 text-sm text-slate-600">
                <li><a href="#" className="hover:text-blue-600 transition-colors">Bhigwan Road</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">MIDC Area</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Jalochi</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Cinema Road</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Subscribe to Deals</h4>
              <p className="text-slate-500 text-sm mb-4">Get the best weekly offers directly in your inbox.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-slate-50 px-4 py-2 rounded-xl text-sm w-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
                <button className="bg-blue-600 text-white p-2 rounded-xl px-4">
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-xs">
            <p>© 2024 BaramatiConnect Hub. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-blue-600">Privacy Policy</a>
              <a href="#" className="hover:text-blue-600">Terms of Service</a>
              <a href="#" className="hover:text-blue-600">Sitemap</a>
            </div>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-all"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-blue-400 hover:text-white transition-all"><i className="fab fa-twitter"></i></a>
              <a href="#" className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-pink-500 hover:text-white transition-all"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
