import React from 'react';
import Countdown from './Countdown';
import { ArrowRight, MapPin, Calendar } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700">
      
      {/* Animated Background Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center z-10">
        
        {/* Text Content */}
        <div className="text-center lg:text-left text-white">
          <div className="inline-block px-4 py-1 mb-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-semibold tracking-wide text-blue-100">
            ✨ The Biggest Education Fair in 2026
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight mb-6">
            Design Your <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
              Future Today
            </span>
          </h1>
          <p className="text-lg text-blue-100 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            Temukan kampus impianmu, konsultasi jurusan langsung dengan ahlinya, 
            dan raih peluang beasiswa eksklusif. Event wajib buat Gen Z yang gak mau salah jurusan!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a href="#universities" className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-700 rounded-xl font-bold hover:bg-blue-50 transition shadow-lg hover:shadow-white/20 transform hover:-translate-y-1">
              Explore Kampus <ArrowRight size={20} />
            </a>
            <a href="#register" className="flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-white/30 text-white rounded-xl font-bold hover:bg-white/10 transition backdrop-blur-sm">
              Daftar Sekarang
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 text-sm font-medium text-blue-200">
            <span className="flex items-center gap-2"><MapPin size={16} /> SMAN 1 Bambanglipuro</span>
            <span className="flex items-center gap-2"><Calendar size={16} /> 20 Mei 2026</span>
          </div>
        </div>

        {/* Visual Content */}
        <div className="relative">
          <Countdown />
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 rotate-2 hover:rotate-0 transition-transform duration-500 group">
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop" 
              alt="Students" 
              className="w-full h-auto object-cover transform group-hover:scale-110 transition-transform duration-700" 
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
              <div>
                <p className="text-white font-bold text-2xl">50+ Universitas</p>
                <p className="text-gray-300 text-sm">Bergabung dari seluruh Indonesia</p>
              </div>
            </div>
          </div>
          
          {/* Floating Elements */}
          <div className="absolute -top-10 -right-10 bg-white p-4 rounded-2xl shadow-xl animate-bounce hidden md:block">
            <span className="text-4xl">🎓</span>
          </div>
          <div className="absolute -bottom-5 -left-5 bg-white p-4 rounded-2xl shadow-xl animate-pulse hidden md:block">
            <span className="text-4xl">🚀</span>
          </div>
        </div>

      </div>
      
      {/* Wave Separator */}
      <div className="absolute bottom-0 w-full leading-none z-20">
         <svg className="block w-full h-16 sm:h-24 text-slate-50" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path fill="currentColor" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;