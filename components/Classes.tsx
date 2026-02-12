import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { YogaClass } from '../types';

const Classes: React.FC = () => {
  const [classes, setClasses] = useState<YogaClass[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    const { data, error } = await supabase
      .from('classes')
      .select('*')
      .order('display_order');

    if (error) {
      console.error('Error fetching classes:', error);
    } else {
      const mappedData = (data as any[]).map(item => ({
        id: item.id,
        name: item.name,
        description: item.description,
        duration: item.duration,
        instructor: item.instructor,
        image_url: item.image_url,
        display_order: item.display_order
      }));
      setClasses(mappedData);
    }
    setIsLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif mb-4">Modalidades</h2>
        <p className="text-stone-600 dark:text-stone-400 max-w-xl mx-auto">
          Práticas diversificadas adaptadas às tuas necessidades, do vigor físico à serenidade meditativa.
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-12 h-12 animate-spin text-rose-500" />
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {classes.map((yogaClass, idx) => (
            <motion.div
              key={yogaClass.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative h-[450px] rounded-[40px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <img
                src={yogaClass.image_url}
                alt={yogaClass.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-rose-900/90 transition-colors duration-500" />

              <div className="absolute bottom-0 p-8 w-full text-white transform group-hover:-translate-y-4 transition-transform duration-500">
                <span className="text-xs uppercase tracking-widest text-rose-300 mb-2 block font-bold">
                  {yogaClass.duration}
                </span>
                <h3 className="text-3xl font-serif mb-3 leading-tight">{yogaClass.name}</h3>
                <p className="text-sm text-stone-200 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-3">
                  {yogaClass.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Classes;
