
import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24 md:py-32 overflow-hidden">
      <div className="text-center mb-16">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-rose-500 font-serif italic text-xl mb-4 block"
        >
          O que dizem as nossas alunas
        </motion.span>
        <h2 className="text-4xl md:text-5xl font-serif mb-4 text-stone-800 dark:text-stone-100">
          Experiências que Transformam
        </h2>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {TESTIMONIALS.map((t, idx) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className="relative p-10 rounded-[40px] bg-white dark:bg-zinc-900 border border-stone-100 dark:border-zinc-800 shadow-xl shadow-stone-200/40 dark:shadow-none"
          >
            <div className="absolute top-8 right-10 text-rose-100 dark:text-rose-900/30">
              <Quote className="w-16 h-16" fill="currentColor" />
            </div>

            <div className="flex gap-1 mb-6">
              {[...Array(t.rating || 5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
              ))}
            </div>

            <p className="text-stone-600 dark:text-stone-300 mb-8 italic leading-relaxed text-lg relative z-10">
              "{t.content}"
            </p>

            <div className="flex items-center gap-4">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-14 h-14 rounded-full border-2 border-rose-100 dark:border-rose-900"
              />
              <div>
                <h4 className="font-serif font-bold text-stone-800 dark:text-stone-100">{t.name}</h4>
                <p className="text-xs text-rose-500 uppercase tracking-widest font-semibold">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-16 text-center"
      >
        <p className="text-stone-400 text-sm italic">
          Junta-te a mais de 50 mulheres que encontraram o seu equilíbrio na Shakti Shala.
        </p>
      </motion.div>
    </div>
  );
};

export default Testimonials;
