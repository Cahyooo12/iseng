import React from 'react';
import { Instagram, Youtube, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <img src="https://uploads.onecompiler.io/43w9rf9r9/446gjpxtm/P%20(19).png" alt="Logo" className="h-10 w-auto brightness-0 invert" />
              <span className="font-bold text-xl text-white">BUF 2026</span>
            </div>
            <p className="mb-6 leading-relaxed max-w-sm">
              Bamsayota University Fair adalah platform edukasi tahunan yang menghubungkan ribuan siswa dengan institusi pendidikan tinggi terbaik.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-600 hover:text-white transition-colors"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors"><Youtube size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-colors"><Twitter size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="hover:text-brand-400 transition">Tentang Kami</a></li>
              <li><a href="#universities" className="hover:text-brand-400 transition">Daftar Universitas</a></li>
              <li><a href="#sponsors" className="hover:text-brand-400 transition">Info Sponsor</a></li>
              <li><a href="#register" className="hover:text-brand-400 transition">Daftar Peserta</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Hubungi Kami</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <MapPin size={20} className="text-brand-500 shrink-0" />
                <span>SMA Negeri 1 Bambanglipuro, Bantul, Yogyakarta</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone size={20} className="text-brand-500 shrink-0" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail size={20} className="text-brand-500 shrink-0" />
                <span>panitia@bamsayota.local</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-sm">
          <p>&copy; 2025 Bamsayota University Fair. Made with ❤️ by Panitia IT.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;