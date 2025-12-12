import React from 'react';
import { SCHEDULE } from '../constants';

const Schedule: React.FC = () => {
  return (
    <section id="schedule" className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900">Rundown Acara</h2>
          <p className="text-slate-600 mt-2">Jangan lewatkan sesi-sesi penting berikut ini</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-brand-100 hidden md:block transform -translate-x-1/2"></div>
          
          <div className="space-y-12">
            {SCHEDULE.map((item, index) => (
              <div key={index} className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Content Card */}
                <div className="flex-1 w-full">
                  <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 hover:shadow-xl transition-shadow relative group">
                    <div className={`absolute top-6 ${index % 2 === 0 ? 'left-0 md:-left-3' : 'left-0 md:-right-3'} w-6 h-6 bg-white transform rotate-45 border-l border-b border-slate-100 hidden md:block`}></div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="inline-block px-3 py-1 rounded-full bg-brand-50 text-brand-700 font-bold text-sm">
                        {item.time} WIB
                      </span>
                      <span className="text-2xl">{item.icon}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">{item.title}</h3>
                    <p className="text-slate-600 mt-1 text-sm">{item.description}</p>
                  </div>
                </div>

                {/* Center Dot */}
                <div className="relative flex items-center justify-center w-16 md:w-12 flex-shrink-0">
                  <div className="w-4 h-4 bg-brand-600 rounded-full ring-4 ring-brand-100 z-10"></div>
                </div>

                {/* Empty Space for alignment */}
                <div className="flex-1 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Schedule;