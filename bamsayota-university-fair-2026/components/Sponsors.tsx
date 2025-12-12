import React from 'react';
import { SPONSORS } from '../constants';
import { TrendingUp, Users, Target } from 'lucide-react';

const Sponsors: React.FC = () => {
  return (
    <section id="sponsors" className="py-20 overflow-hidden bg-white">
      
      {/* Introduction to Sponsors */}
      <div className="text-center mb-10 px-6">
        <h2 className="text-3xl font-bold text-slate-900">Proudly Supported By</h2>
        <p className="text-slate-500 mt-2">Brand terkemuka yang peduli pendidikan Indonesia</p>
      </div>

      {/* Infinite Marquee */}
      <div className="relative w-full py-10 bg-slate-50 border-y border-slate-100">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-50 to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-50 to-transparent z-10"></div>
        
        <div className="flex overflow-hidden">
          <div className="flex animate-marquee gap-12 items-center whitespace-nowrap pl-12">
            {[...SPONSORS, ...SPONSORS, ...SPONSORS].map((sponsor, idx) => (
              <div key={`${sponsor.name}-${idx}`} className="flex items-center justify-center min-w-[150px] opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer">
                <img src={sponsor.logo} alt={sponsor.name} className="h-12 w-auto object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action for Sponsors */}
      <div className="max-w-6xl mx-auto mt-24 px-6">
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600 rounded-full filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="grid md:grid-cols-2 gap-10 items-center relative z-10">
            <div>
              <span className="text-brand-400 font-bold tracking-wider text-sm uppercase">Sponsorship Opportunity</span>
              <h3 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">
                Tingkatkan Brand Awareness di Kalangan Gen Z!
              </h3>
              <p className="text-slate-300 mb-8">
                Bergabunglah sebagai partner kami dan dapatkan eksposur langsung ke 1000+ siswa SMA, guru, dan orang tua.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4 text-white">
                  <div className="p-2 bg-brand-600/20 rounded-lg text-brand-400"><TrendingUp size={20} /></div>
                  <span className="font-medium">Boost Brand Visibility</span>
                </div>
                <div className="flex items-center gap-4 text-white">
                  <div className="p-2 bg-brand-600/20 rounded-lg text-brand-400"><Users size={20} /></div>
                  <span className="font-medium">Direct Access to 1000+ Students</span>
                </div>
                <div className="flex items-center gap-4 text-white">
                  <div className="p-2 bg-brand-600/20 rounded-lg text-brand-400"><Target size={20} /></div>
                  <span className="font-medium">Targeted Youth Marketing</span>
                </div>
              </div>

              <a href="mailto:partnership@bamsayota.local" className="inline-block px-8 py-4 bg-brand-600 text-white font-bold rounded-xl shadow-lg hover:bg-brand-500 transition-transform transform hover:-translate-y-1">
                Jadilah Sponsor Kami
              </a>
            </div>
            
            <div className="hidden md:flex justify-center">
              <img src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=800&auto=format&fit=crop" alt="Business Meeting" className="rounded-2xl shadow-2xl border border-white/10 opacity-90" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sponsors;