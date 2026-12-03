'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Navigation } from 'lucide-react';
import { SITE } from '@/config/site';

export default function LocationMap() {
 return (
 <section className="w-full h-[450px] relative overflow-hidden group bg-background">
 <iframe
  src="https://maps.google.com/maps?q=TARABYA+F%C4%B0NAL+%C3%96ZEL+%C3%96%C4%9ERET%C4%B0M+KURSU%2C+Ferahevler%2C+Ayd%C4%B1n+Sokak+No%3A13%2C+Sar%C4%B1yer&t=&z=16&ie=UTF8&iwloc=&output=embed"
  width="100%"
  height="100%"
  style={{ border: 0, filter: 'grayscale(1) contrast(1.2) invert(0.9)' }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  className="transition-all duration-1000 group-hover:grayscale-0 group-hover:invert-0 group-hover:contrast-100"
  title="Tarabya Final Özel Öğretim Kursu konumu – Google Haritalar"
 />
 
 {/* Sanatsal Geçiş Katmanları */}
 <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_120px_rgba(0,0,0,0.9)]" />
 <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background via-background/80 to-transparent pointer-events-none" />
 <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none" />
 
 {/* Konum Etiketi */}
 <motion.div 
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  className="absolute bottom-12 left-12 p-6 rounded-3xl bg-background/60 bg-background/95 border border-black/10 dark:border-white/10 pointer-events-none z-20 hidden md:block"
 >
  <div className="text-primary-light font-bold text-xs uppercase tracking-widest mb-2">Konum</div>
  <div className="text-slate-900 dark:text-white font-medium">Aydın Sokak No:13, Ferahevler</div>
  <div className="text-slate-500 dark:text-white/40 text-sm font-light">Sarıyer / İstanbul</div>
 </motion.div>

 {/* Google Haritalar yönlendirmesi (mobilde de görünür) */}
 <div className="absolute bottom-6 right-6 z-20 flex flex-col sm:flex-row gap-2">
  <a href={SITE.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#E21F26] hover:bg-[#BE1821] text-white text-sm font-semibold shadow-lg transition-colors">
  <Navigation className="w-4 h-4" /> Yol Tarifi Al
  </a>
  <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-background/95 border border-black/10 dark:border-white/15 text-slate-900 dark:text-white text-sm font-semibold shadow-lg">
  Google Haritalar&apos;da Aç
  </a>
 </div>
 </section>
 );
}
