
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Sparkle } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: <Heart className="w-8 h-8 text-rose-500" />,
      title: "Espiritualidade",
      description: "Foco na cura profunda e na conexão com o teu eu superior através de tradições milenares."
    },
    {
      icon: <Users className="w-8 h-8 text-rose-500" />,
      title: "Comunidade",
      description: "Um espaço criado por mulheres para mulheres, onde a amizade e o apoio mútuo florescem."
    },
    {
      icon: <Sparkle className="w-8 h-8 text-rose-500" />,
      title: "Bem-estar",
      description: "Equilíbrio físico e mental para todos os níveis, desde iniciantes a praticantes experientes."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-24 md:py-32">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1579454566790-f9e5697ddf36?q=80&w=1342&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Interior do Estúdio"
            className="rounded-3xl shadow-2xl z-10 relative"
          />
          <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-rose-200 dark:bg-rose-900/50 rounded-2xl -z-0 blur-xl opacity-60" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-rose-100 dark:border-rose-900/20 rounded-full -z-10" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-rose-500 font-serif italic text-xl mb-4 block">A nossa filosofia</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-8 text-stone-800 dark:text-stone-100">
            Muito mais do que um estúdio de Yoga.
          </h2>
          <p className="text-stone-600 dark:text-stone-400 text-lg mb-12 leading-relaxed">
            Na Shakti Shala, acreditamos que o Yoga é uma porta de entrada para uma vida mais consciente e vibrante. Tania Soares fundou este espaço em Quarteira para oferecer uma abordagem tradicional, porém moderna, focada na comunidade e no apoio emocional.
          </p>

          <div className="space-y-8">
            {values.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex items-start gap-6"
              >
                <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm border border-stone-100 dark:border-zinc-800">
                  {value.icon}
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold mb-2 text-stone-800 dark:text-stone-100">
                    {value.title}
                  </h3>
                  <p className="text-stone-600 dark:text-stone-400">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
