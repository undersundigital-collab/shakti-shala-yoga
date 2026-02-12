
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { STUDIO_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Decorative Elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-rose-200/30 dark:bg-rose-900/10 blur-[80px] rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-100/20 dark:bg-blue-900/10 blur-[100px] rounded-full"
      />

      <div className="max-w-5xl mx-auto px-4 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 text-xs font-bold tracking-widest uppercase mb-8">
            <Sparkles className="w-4 h-4" />
            <span>Bem-vinda à tua jornada</span>
          </div>

          <h1 className="text-5xl md:text-8xl font-serif mb-6 leading-tight">
            Descobre a tua <br />
            <span className="italic text-rose-500 dark:text-rose-400">Paz Interior</span>
          </h1>

          <p className="text-lg md:text-xl text-stone-600 dark:text-stone-400 max-w-2xl mb-12 leading-relaxed font-light">
            No coração de Quarteira, um refúgio para o corpo e alma. <br className="hidden md:block" /> Práticas tradicionais, ambiente comunitário e cura espiritual.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={STUDIO_INFO.acuityBooking}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-rose-500 hover:bg-rose-600 text-white px-10 py-5 rounded-full text-lg font-bold shadow-xl shadow-rose-200 dark:shadow-rose-950/20 transition-all"
            >
              Reservar Aula
            </motion.a>
            <motion.a
              whileHover={{ x: 5 }}
              href="#horarios"
              className="group flex items-center gap-2 text-stone-800 dark:text-stone-200 font-semibold"
            >
              Ver Horário
              <motion.span className="group-hover:translate-y-1 transition-transform">
                <ArrowDown className="w-5 h-5 text-rose-500" />
              </motion.span>
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Floating Image Decoration (realistic placeholder) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 1.5 }}
        className="absolute bottom-0 right-0 w-1/3 max-w-md hidden lg:block opacity-40 dark:opacity-20"
      >
        <img
          src="https://picsum.photos/seed/yoga-pose/800/1000"
          alt="Yoga Flow"
          className="rounded-tl-[100px] grayscale"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
