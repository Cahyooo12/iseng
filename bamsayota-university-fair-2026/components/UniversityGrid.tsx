import React from 'react';
import { UNIVERSITIES } from '../constants';
import { ExternalLink } from 'lucide-react';

const UniversityGrid: React.FC = () => {
  return (
    <section id="universities" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-600 font-bold tracking-wider uppercase text-sm">Partisipan</span>
          <h2 className="text-4xl font-extrabold mt-2 text-slate-900">Top Universities</h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Kami menghadirkan universitas terbaik negeri dan swasta untuk masa depanmu. Klik untuk info lebih lanjut.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {UNIVERSITIES.map((uni, index) => (
            <a 
              key={index} 
              href={uni.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-brand-200 relative overflow-hidden flex flex-col items-center text-center"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-400 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              
              <div className="w-24 h-24 mb-4 p-2 bg-slate-50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <img src={uni.logo} alt={uni.name} className="max-w-full max-h-full object-contain" />
              </div>
              
              <h3 className="font-bold text-slate-800 text-lg leading-tight group-hover:text-brand-600 transition-colors">
                {uni.name}
              </h3>
              <p className="text-xs text-slate-500 mt-2 line-clamp-2">{uni.description}</p>
              
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-2 right-2 text-brand-500">
                <ExternalLink size={16} />
              </div>
            </a>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <button className="px-8 py-3 bg-white border border-slate-300 text-slate-600 font-semibold rounded-full hover:bg-slate-50 hover:text-brand-600 transition">
            Lihat Semua Kampus (50+)
          </button>
        </div>
      </div>
    </section>
  );
};

export default UniversityGrid;