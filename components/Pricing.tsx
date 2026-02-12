
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Loader2, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../constants';
import { supabase } from '../lib/supabaseClient';
import { PricingPlan } from '../types';

const Pricing: React.FC = () => {
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchPricing();
  }, []);

  const fetchPricing = async () => {
    const { data, error } = await supabase
      .from('pricing')
      .select('*')
      .order('display_order');

    if (error) {
      console.error('Error fetching pricing:', error);
    } else {
      const mappedData = (data as any[]).map(item => ({
        id: item.id,
        name: item.name,
        subtitle: item.subtitle,
        price: item.price,
        isPopular: item.is_popular,
        category: item.category,
        display_order: item.display_order,
        ctaText: item.cta_text,
        features: item.features
      }));
      setPlans(mappedData);
    }
    setIsLoading(false);
  };

  const mainPlans = plans.filter(p => p.category === 'plan');
  const privatePlans = plans.filter(p => p.category === 'private');

  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif mb-4">Investe em Ti</h2>
        <p className="text-stone-600 dark:text-stone-400">
          Planos flexíveis desenhados para se adaptarem ao teu estilo de vida.
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-12 h-12 animate-spin text-rose-500" />
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {mainPlans.map((plan, idx) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`relative flex flex-col p-8 rounded-[40px] bg-white dark:bg-zinc-900 border transition-all duration-300 hover:-translate-y-2 ${plan.isPopular
                  ? 'border-rose-400 shadow-2xl shadow-rose-200 dark:shadow-none'
                  : 'border-stone-100 dark:border-zinc-800 shadow-xl shadow-stone-200/50 dark:shadow-none'
                  }`}
              >
                {plan.isPopular && (
                  <div className="absolute top-0 right-10 transform -translate-y-1/2 bg-rose-500 text-white text-[10px] uppercase font-bold tracking-[0.2em] px-4 py-1.5 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    Mais Popular
                  </div>
                )}

                <h3 className="text-2xl font-serif font-bold mb-1">{plan.name}</h3>
                {plan.subtitle && <p className="text-xs text-stone-400 uppercase font-bold mb-4">{plan.subtitle}</p>}

                <div className="flex items-baseline gap-1 mb-8 mt-auto">
                  <span className="text-4xl font-serif font-bold text-rose-600 dark:text-rose-400">{plan.price}</span>
                  {plan.category === 'plan' && !plan.name.includes('Avulso') && <span className="text-stone-400 text-sm">/mês</span>}
                </div>

                <ul className="space-y-4 mb-10">
                  {plan.features?.map(feature => (
                    <li key={feature} className="flex items-start gap-3 text-stone-600 dark:text-stone-400 text-sm">
                      <div className="mt-1 w-5 h-5 rounded-full bg-rose-50 dark:bg-rose-900/30 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-rose-600 dark:text-rose-400" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={STUDIO_INFO.acuityBooking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-4 rounded-2xl font-bold text-center transition-all ${plan.isPopular
                    ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-lg shadow-rose-200 dark:shadow-none'
                    : 'bg-stone-50 dark:bg-zinc-800 hover:bg-rose-50 dark:hover:bg-rose-900/20 text-stone-800 dark:text-stone-100'
                    }`}
                >
                  {plan.ctaText || 'Comprar Agora'}
                </a>
              </motion.div>
            ))}
          </div>

          <div className="p-10 rounded-[40px] bg-rose-100/30 dark:bg-rose-900/10 border border-rose-200/50 dark:border-rose-900/20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h4 className="text-2xl font-serif font-bold mb-2">Aulas Privadas & Domicílio</h4>
                <p className="text-stone-600 dark:text-stone-400 max-w-xl">
                  Oferecemos sessões personalizadas para focar em necessidades específicas ou recuperação.
                  Disponível no estúdio ou no conforto da tua casa.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                {privatePlans.map(p => (
                  <div key={p.id} className="bg-white dark:bg-zinc-800 p-6 rounded-3xl border border-rose-100 dark:border-zinc-700 min-w-[200px] text-center shadow-sm">
                    <p className="text-[10px] uppercase font-bold text-stone-400 mb-1">{p.subtitle}</p>
                    <p className="text-2xl font-serif font-bold text-rose-500">{p.price}</p>
                  </div>
                ))}
              </div>

              <a
                href={privatePlans[0]?.ctaText?.toLowerCase().includes('tel') ? `tel:${STUDIO_INFO.phone}` : STUDIO_INFO.acuityBooking}
                className="flex items-center gap-3 bg-stone-900 dark:bg-white text-white dark:text-stone-900 px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-transform"
              >
                <Phone className="w-5 h-5" />
                {privatePlans[0]?.ctaText || 'Agendar Agora'}
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Pricing;
