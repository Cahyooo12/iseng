import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UniversityGrid from './components/UniversityGrid';
import Schedule from './components/Schedule';
import Sponsors from './components/Sponsors';
import Footer from './components/Footer';
import { ArrowUp } from 'lucide-react';

const App: React.FC = () => {
  const [showScroll, setShowScroll] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 2000);

    const checkScrollTop = () => {
      if (!showScroll && window.pageYOffset > 400) {
        setShowScroll(true);
      } else if (showScroll && window.pageYOffset <= 400) {
        setShowScroll(false);
      }
    };

    window.addEventListener('scroll', checkScrollTop);
    return () => {
      window.removeEventListener('scroll', checkScrollTop);
      clearTimeout(timer);
    };
  }, [showScroll]);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-white z-[9999] flex flex-col items-center justify-center">
        <img src="https://uploads.onecompiler.io/43w9rf9r9/446gjpxtm/P%20(19).png" alt="Loading" className="w-24 h-24 mb-4 animate-bounce" />
        <div className="w-48 h-1 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-brand-600 animate-marquee w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="font-sans text-slate-900 bg-white">
      <Navbar />
      <main>
        <Hero />
        
        {/* About Teaser (Card Style) */}
        <section id="about" className="py-20 -mt-20 relative z-20 px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
            <div className="glass-card bg-white p-8 rounded-2xl shadow-xl hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-2xl mb-4">📘</div>
              <h3 className="text-xl font-bold mb-2">Info Jurusan Lengkap</h3>
              <p className="text-slate-600 text-sm">Dapatkan panduan lengkap tentang prospek karir dan mata kuliah dari setiap jurusan.</p>
            </div>
            <div className="glass-card bg-white p-8 rounded-2xl shadow-xl hover:-translate-y-2 transition-transform duration-300 border-b-4 border-brand-500">
              <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-lg flex items-center justify-center text-2xl mb-4">💡</div>
              <h3 className="text-xl font-bold mb-2">Konsultasi Karir</h3>
              <p className="text-slate-600 text-sm">Bingung pilih mana? Ngobrol langsung dengan kakak tingkat dan konselor.</p>
            </div>
            <div className="glass-card bg-white p-8 rounded-2xl shadow-xl hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center text-2xl mb-4">💸</div>
              <h3 className="text-xl font-bold mb-2">Info Beasiswa</h3>
              <p className="text-slate-600 text-sm">Akses eksklusif ke informasi beasiswa full dan parsial dari berbagai kampus.</p>
            </div>
          </div>
        </section>

        <UniversityGrid />
        <Schedule />
        <Sponsors />
        
        {/* Registration CTA */}
        <section id="register" className="py-24 bg-slate-900 relative overflow-hidden">
           <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '32px 32px'}}></div>
           <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
             <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Siap Menentukan Masa Depan?</h2>
             <p className="text-xl text-slate-300 mb-10">Acaranya GRATIS dan terbuka untuk umum. Jangan lupa ajak teman-temanmu!</p>
             <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <a href="https://forms.gle/sample" target="_blank" rel="noreferrer" className="px-10 py-4 bg-brand-600 text-white font-bold rounded-xl text-lg shadow-lg hover:bg-brand-500 hover:scale-105 transition-all">
                 Daftar Peserta Sekarang
               </a>
               <a href="#" className="px-10 py-4 bg-slate-800 text-white font-bold rounded-xl text-lg hover:bg-slate-700 transition-all border border-slate-700">
                 Hubungi Panitia
               </a>
             </div>
           </div>
        </section>

      </main>
      <Footer />
      
      <button 
        onClick={scrollTop} 
        className={`fixed bottom-8 right-8 p-4 bg-brand-600 text-white rounded-full shadow-2xl hover:bg-brand-700 transition-all transform z-40 ${showScroll ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </button>
    </div>
  );
};

export default App;