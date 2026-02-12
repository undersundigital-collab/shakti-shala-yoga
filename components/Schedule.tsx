
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar } from 'lucide-react';
import { STUDIO_INFO } from '../constants';
import { supabase } from '../lib/supabaseClient';
import { ScheduleItem as ScheduleItemType } from '../types';

const Schedule: React.FC = () => {
  const [scheduleItems, setScheduleItems] = useState<ScheduleItemType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const days = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

  useEffect(() => {
    const fetchSchedule = async () => {
      const { data, error } = await supabase
        .from('schedule')
        .select('*')
        .order('day')
        .order('time');

      if (error) {
        console.error('Error fetching schedule:', error);
      } else {
        // Mapeamos class_name (DB) para className (Type)
        const mappedData = (data as any[]).map(item => ({
          id: item.id,
          day: item.day,
          time: item.time,
          className: item.class_name,
          instructor: item.instructor
        }));
        setScheduleItems(mappedData);
      }
      setIsLoading(false);
    };

    fetchSchedule();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
        <div>
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Horário Semanal</h2>
          <p className="text-stone-600 dark:text-stone-400">
            Aulas fixas para que possas planear a tua rotina de bem-estar.
          </p>
        </div>
        <a
          href={STUDIO_INFO.acuityBooking}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold border-b-2 border-rose-200 hover:border-rose-500 transition-all pb-1"
        >
          <Clock className="w-5 h-5" />
          Ver disponibilidade em tempo real
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? (
          <div className="col-span-full flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          days.map((day, dIdx) => {
            const dayItems = scheduleItems.filter(item => item.day === day);
            return (
              <motion.div
                key={day}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: dIdx * 0.1 }}
                className="bg-white dark:bg-zinc-900/50 p-6 rounded-3xl border border-stone-100 dark:border-zinc-800 shadow-sm"
              >
                <h3 className="text-xl font-serif font-bold text-rose-500 mb-6 flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  {day}
                </h3>

                <div className="space-y-6">
                  {dayItems.length > 0 ? (
                    dayItems.map(item => (
                      <div key={item.id} className="relative pl-6 border-l-2 border-rose-100 dark:border-rose-900/30">
                        <div className="absolute left-[-5px] top-1 w-2 h-2 bg-rose-400 rounded-full" />
                        <span className="text-xs font-bold text-stone-400 uppercase tracking-tighter block mb-1">
                          {item.time}
                        </span>
                        <h4 className="text-lg font-medium text-stone-800 dark:text-stone-100">
                          {item.className}
                        </h4>
                        <p className="text-sm text-stone-500 dark:text-stone-400">
                          com {item.instructor}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm italic text-stone-400 py-4 text-center border border-dashed border-stone-200 dark:border-zinc-800 rounded-xl">
                      Sem aulas agendadas
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Schedule;
