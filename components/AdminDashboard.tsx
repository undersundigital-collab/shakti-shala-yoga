
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Edit, Trash2, Plus, LogOut, Loader2, Calendar } from 'lucide-react';
import { CLASSES } from '../constants';
import { supabase } from '../lib/supabaseClient';
import { ScheduleItem, PricingPlan, YogaClass } from '../types';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'classes' | 'schedule' | 'pricing'>('classes');
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [pricing, setPricing] = useState<PricingPlan[]>([]);
  const [classes, setClasses] = useState<YogaClass[]>([]);
  const [isItemsLoading, setIsItemsLoading] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<ScheduleItem> | null>(null);
  const [editingPricing, setEditingPricing] = useState<Partial<PricingPlan> | null>(null);
  const [editingClass, setEditingClass] = useState<Partial<YogaClass> | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const days = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];

  useEffect(() => {
    if (activeTab === 'schedule') {
      fetchSchedule();
    } else if (activeTab === 'pricing') {
      fetchPricing();
    } else if (activeTab === 'classes') {
      fetchClasses();
    }
  }, [activeTab]);

  const fetchSchedule = async () => {
    setIsItemsLoading(true);
    const { data, error } = await supabase
      .from('schedule')
      .select('*')
      .order('day')
      .order('time');

    if (error) {
      console.error('Error fetching schedule:', error);
    } else {
      const mappedData = (data as any[]).map(item => ({
        id: item.id,
        day: item.day,
        time: item.time,
        className: item.class_name,
        instructor: item.instructor
      }));

      // Ordenação manual para garantir que os dias seguem a ordem da semana
      const sortedData = [...mappedData].sort((a, b) => {
        const dayA = days.indexOf(a.day);
        const dayB = days.indexOf(b.day);
        if (dayA !== dayB) return dayA - dayB;
        return a.time.localeCompare(b.time);
      });

      setSchedule(sortedData);
    }
    setIsItemsLoading(false);
  };

  const handleSaveSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    setIsSaving(true);
    const payload = {
      day: editingItem.day,
      time: editingItem.time,
      class_name: editingItem.className,
      instructor: editingItem.instructor
    };

    let error;
    if (editingItem.id) {
      const { error: err } = await supabase
        .from('schedule')
        .update(payload)
        .eq('id', editingItem.id);
      error = err;
    } else {
      const { error: err } = await supabase
        .from('schedule')
        .insert([payload]);
      error = err;
    }

    if (error) {
      console.error('Error saving schedule:', error);
      alert('Erro ao guardar horário.');
    } else {
      setEditingItem(null);
      fetchSchedule();
    }
    setIsSaving(false);
  };

  const handleDeleteSchedule = async (id: string) => {
    if (!confirm('Tem a certeza que deseja eliminar esta aula?')) return;

    const { error } = await supabase
      .from('schedule')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting schedule:', error);
      alert('Erro ao eliminar aula.');
    } else {
      fetchSchedule();
    }
  };

  const fetchPricing = async () => {
    setIsItemsLoading(true);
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
      setPricing(mappedData);
    }
    setIsItemsLoading(false);
  };

  const handleSavePricing = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPricing) return;

    setIsSaving(true);
    const payload = {
      name: editingPricing.name,
      subtitle: editingPricing.subtitle,
      price: editingPricing.price,
      is_popular: editingPricing.isPopular,
      category: editingPricing.category,
      display_order: editingPricing.display_order,
      cta_text: editingPricing.ctaText,
      features: editingPricing.features
    };

    let error;
    if (editingPricing.id) {
      const { error: err } = await supabase
        .from('pricing')
        .update(payload)
        .eq('id', editingPricing.id);
      error = err;
    } else {
      const { error: err } = await supabase
        .from('pricing')
        .insert([payload]);
      error = err;
    }

    if (error) {
      console.error('Error saving pricing:', error);
      alert('Erro ao guardar preçário.');
    } else {
      setEditingPricing(null);
      fetchPricing();
    }
    setIsSaving(false);
  };

  const handleDeletePricing = async (id: string) => {
    if (!confirm('Tem a certeza que deseja eliminar este plano?')) return;

    const { error } = await supabase
      .from('pricing')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting pricing:', error);
      alert('Erro ao eliminar plano.');
    } else {
      fetchPricing();
    }
  };

  const fetchClasses = async () => {
    setIsItemsLoading(true);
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
    setIsItemsLoading(false);
  };

  const handleSaveClass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingClass) return;

    setIsSaving(true);
    const payload = {
      name: editingClass.name,
      description: editingClass.description,
      duration: editingClass.duration,
      instructor: editingClass.instructor,
      image_url: editingClass.image_url,
      display_order: editingClass.display_order
    };

    let error;
    if (editingClass.id) {
      const { error: err } = await supabase
        .from('classes')
        .update(payload)
        .eq('id', editingClass.id);
      error = err;
    } else {
      const { error: err } = await supabase
        .from('classes')
        .insert([payload]);
      error = err;
    }

    if (error) {
      console.error('Error saving class:', error);
      alert('Erro ao guardar modalidade.');
    } else {
      setEditingClass(null);
      fetchClasses();
    }
    setIsSaving(false);
  };

  const handleDeleteClass = async (id: string) => {
    if (!confirm('Tem a certeza que deseja eliminar esta modalidade?')) return;

    const { error } = await supabase
      .from('classes')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting class:', error);
      alert('Erro ao eliminar modalidade.');
    } else {
      fetchClasses();
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-20 min-h-[70vh]">
      <div className="mb-12 flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-serif font-bold mb-2">Painel de Controlo</h2>
          <p className="text-stone-500 dark:text-stone-400">Olá Tania! Aqui podes gerir os conteúdos do teu estúdio de yoga Shakti Shala.</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-stone-400 hover:text-rose-500 transition-colors text-sm font-bold bg-stone-100 dark:bg-zinc-900 px-4 py-2 rounded-xl"
        >
          <LogOut className="w-4 h-4" /> Sair
        </button>
      </div>

      <div className="flex gap-4 mb-8 p-1 bg-stone-100 dark:bg-zinc-900 rounded-2xl w-fit">
        {(['classes', 'schedule', 'pricing'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === tab
              ? 'bg-white dark:bg-zinc-800 shadow-sm text-rose-500'
              : 'text-stone-500 hover:text-stone-800 dark:hover:text-stone-200'
              }`}
          >
            {tab === 'classes' ? 'Modalidades' : tab === 'schedule' ? 'Horários' : 'Preçário'}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-[32px] p-8 shadow-xl shadow-stone-200/50 dark:shadow-none border border-stone-100 dark:border-zinc-800">
        {activeTab === 'classes' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-serif font-bold">Gestão de Modalidades</h3>
              {!editingClass && (
                <div className="flex items-center gap-4">
                  {classes.length >= 4 && (
                    <span className="text-xs text-rose-400 font-bold bg-rose-50 dark:bg-rose-900/20 px-3 py-1 rounded-lg border border-rose-100 dark:border-rose-900/30">
                      Máximo de 4 modalidades atingido
                    </span>
                  )}
                  <button
                    onClick={() => setEditingClass({
                      name: '',
                      description: '',
                      duration: '60 min',
                      instructor: 'Tania Soares',
                      image_url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80',
                      display_order: classes.length + 1
                    })}
                    disabled={classes.length >= 4}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${classes.length >= 4
                        ? 'bg-stone-100 dark:bg-zinc-800 text-stone-400 cursor-not-allowed border border-stone-200 dark:border-zinc-700'
                        : 'bg-rose-500 text-white hover:bg-rose-600 shadow-lg shadow-rose-200 dark:shadow-none'
                      }`}
                  >
                    <Plus className="w-4 h-4" /> Adicionar Modalidade
                  </button>
                </div>
              )}
            </div>

            {editingClass ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-stone-50 dark:bg-zinc-800/50 p-6 rounded-3xl border border-rose-100 dark:border-rose-900/30 mb-8"
              >
                <form onSubmit={handleSaveClass} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-stone-400 ml-2 mb-1 block">Nome da Modalidade</label>
                      <input
                        type="text"
                        value={editingClass.name || ''}
                        onChange={e => setEditingClass({ ...editingClass, name: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 rounded-xl px-4 py-3 focus:outline-none"
                        placeholder="Ex: Hatha Yoga"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-stone-400 ml-2 mb-1 block">Duração</label>
                      <input
                        type="text"
                        value={editingClass.duration || ''}
                        onChange={e => setEditingClass({ ...editingClass, duration: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 rounded-xl px-4 py-3 focus:outline-none"
                        placeholder="Ex: 60 min"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-stone-400 ml-2 mb-1 block">Instrutor(a)</label>
                      <input
                        type="text"
                        value={editingClass.instructor || ''}
                        onChange={e => setEditingClass({ ...editingClass, instructor: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 rounded-xl px-4 py-3 focus:outline-none"
                        placeholder="Ex: Tania Soares"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-stone-400 ml-2 mb-1 block">URL da Imagem</label>
                      <input
                        type="text"
                        value={editingClass.image_url || ''}
                        onChange={e => setEditingClass({ ...editingClass, image_url: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 rounded-xl px-4 py-3 focus:outline-none text-xs"
                        placeholder="URL da imagem (Unsplash, etc.)"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[10px] uppercase font-bold text-stone-400 ml-2 mb-1 block">Descrição (Hover)</label>
                    <textarea
                      value={editingClass.description || ''}
                      onChange={e => setEditingClass({ ...editingClass, description: e.target.value })}
                      className="w-full bg-white dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 rounded-xl px-4 py-3 focus:outline-none min-h-[100px]"
                      placeholder="Breve descrição que aparece ao passar o rato..."
                      required
                    />
                  </div>
                  <div className="md:col-span-2 flex justify-end gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => setEditingClass(null)}
                      className="px-6 py-2 text-stone-500 font-bold hover:text-stone-800 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="bg-stone-900 dark:bg-white text-white dark:text-stone-900 px-8 py-2 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-all"
                    >
                      {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                      Guardar
                    </button>
                  </div>
                </form>
              </motion.div>
            ) : null}

            {isItemsLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-rose-500" />
              </div>
            ) : (
              <div className="space-y-3">
                {classes.length > 0 ? (
                  classes.map(c => (
                    <div key={c.id} className="flex items-center justify-between p-4 bg-stone-50 dark:bg-zinc-800/50 rounded-2xl border border-stone-100 dark:border-zinc-700/50 group">
                      <div className="flex items-center gap-4">
                        <img src={c.image_url} className="w-12 h-12 rounded-xl object-cover" />
                        <div>
                          <p className="font-bold">{c.name}</p>
                          <p className="text-xs text-stone-500">{c.duration} • {c.instructor}</p>
                        </div>
                      </div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setEditingClass(c)}
                          className="p-2 hover:bg-stone-200 dark:hover:bg-zinc-700 rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteClass(c.id)}
                          className="p-2 hover:bg-rose-100 dark:hover:bg-rose-900/30 text-rose-500 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-stone-400 italic">
                    <Calendar className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    Ainda não existem modalidades configuradas no sistema.
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'schedule' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-serif font-bold">Gestão de Horários</h3>
              {!editingItem && (
                <button
                  onClick={() => setEditingItem({ day: 'Segunda', instructor: 'Tania Soares' })}
                  className="flex items-center gap-2 bg-rose-500 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-rose-600 transition-colors"
                >
                  <Plus className="w-4 h-4" /> Adicionar Aula
                </button>
              )}
            </div>

            {editingItem ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-stone-50 dark:bg-zinc-800/50 p-6 rounded-3xl border border-rose-100 dark:border-rose-900/30 mb-8"
              >
                <form onSubmit={handleSaveSchedule} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-stone-400 ml-2 mb-1 block">Dia</label>
                      <select
                        value={editingItem.day}
                        onChange={e => setEditingItem({ ...editingItem, day: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 rounded-xl px-4 py-3 focus:outline-none"
                        required
                      >
                        {days.map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-stone-400 ml-2 mb-1 block">Horário</label>
                      <input
                        type="text"
                        value={editingItem.time || ''}
                        onChange={e => setEditingItem({ ...editingItem, time: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 rounded-xl px-4 py-3 focus:outline-none"
                        placeholder="Ex: 09:00 - 10:00"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-stone-400 ml-2 mb-1 block">Modalidade</label>
                      <input
                        type="text"
                        value={editingItem.className || ''}
                        onChange={e => setEditingItem({ ...editingItem, className: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 rounded-xl px-4 py-3 focus:outline-none"
                        placeholder="Ex: Hatha Yoga"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-stone-400 ml-2 mb-1 block">Instrutor(a)</label>
                      <input
                        type="text"
                        value={editingItem.instructor || ''}
                        onChange={e => setEditingItem({ ...editingItem, instructor: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 rounded-xl px-4 py-3 focus:outline-none"
                        placeholder="Ex: Tania Soares"
                        required
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2 flex justify-end gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => setEditingItem(null)}
                      className="px-6 py-2 text-stone-500 font-bold hover:text-stone-800 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="bg-stone-900 dark:bg-white text-white dark:text-stone-900 px-8 py-2 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-all"
                    >
                      {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                      Guardar
                    </button>
                  </div>
                </form>
              </motion.div>
            ) : null}

            {isItemsLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-rose-500" />
              </div>
            ) : (
              <div className="space-y-3">
                {schedule.length > 0 ? (
                  schedule.map(item => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-stone-50 dark:bg-zinc-800/50 rounded-2xl border border-stone-100 dark:border-zinc-700/50 group">
                      <div className="flex items-center gap-6">
                        <div className="w-24 text-center">
                          <span className="text-[10px] uppercase font-bold text-stone-400 block">{item.day}</span>
                          <span className="text-sm font-bold text-rose-500">{item.time.split(' ')[0]}</span>
                        </div>
                        <div>
                          <p className="font-bold">{item.className}</p>
                          <p className="text-xs text-stone-500 italic">com {item.instructor}</p>
                        </div>
                      </div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setEditingItem(item)}
                          className="p-2 hover:bg-stone-200 dark:hover:bg-zinc-700 rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteSchedule(item.id)}
                          className="p-2 hover:bg-rose-100 dark:hover:bg-rose-900/30 text-rose-500 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-stone-400 italic">
                    <Calendar className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    Ainda não existem aulas configuradas no sistema.
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'pricing' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-serif font-bold">Gestão de Preçário</h3>
              {!editingPricing && (
                <button
                  onClick={() => setEditingPricing({
                    name: '',
                    price: '',
                    category: 'plan',
                    display_order: pricing.length + 1,
                    ctaText: 'Comprar Agora',
                    features: ['Acesso a todas as aulas', 'Material incluído', 'Balneários equipados']
                  })}
                  className="flex items-center gap-2 bg-rose-500 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-rose-600 transition-colors"
                >
                  <Plus className="w-4 h-4" /> Adicionar Plano
                </button>
              )}
            </div>

            {editingPricing ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-stone-50 dark:bg-zinc-800/50 p-6 rounded-3xl border border-rose-100 dark:border-rose-900/30 mb-8"
              >
                <form onSubmit={handleSavePricing} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-stone-400 ml-2 mb-1 block">Nome do Plano</label>
                      <input
                        type="text"
                        value={editingPricing.name || ''}
                        onChange={e => setEditingPricing({ ...editingPricing, name: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 rounded-xl px-4 py-3 focus:outline-none"
                        placeholder="Ex: 2 x Semana"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-stone-400 ml-2 mb-1 block">Subtítulo</label>
                      <input
                        type="text"
                        value={editingPricing.subtitle || ''}
                        onChange={e => setEditingPricing({ ...editingPricing, subtitle: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 rounded-xl px-4 py-3 focus:outline-none"
                        placeholder="Ex: Mensalidade"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-stone-400 ml-2 mb-1 block">Preço</label>
                      <input
                        type="text"
                        value={editingPricing.price || ''}
                        onChange={e => setEditingPricing({ ...editingPricing, price: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 rounded-xl px-4 py-3 focus:outline-none"
                        placeholder="Ex: 45 €"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-stone-400 ml-2 mb-1 block">Texto do Botão (CTA)</label>
                      <input
                        type="text"
                        value={editingPricing.ctaText || ''}
                        onChange={e => setEditingPricing({ ...editingPricing, ctaText: e.target.value })}
                        className="w-full bg-white dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 rounded-xl px-4 py-3 focus:outline-none"
                        placeholder="Ex: Comprar Agora"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2 space-y-4">
                    <label className="text-[10px] uppercase font-bold text-stone-400 ml-2 block">Vantagens / Features</label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[0, 1, 2].map(idx => (
                        <input
                          key={idx}
                          type="text"
                          value={editingPricing.features?.[idx] || ''}
                          onChange={e => {
                            const newFeatures = [...(editingPricing.features || [])];
                            newFeatures[idx] = e.target.value;
                            setEditingPricing({ ...editingPricing, features: newFeatures });
                          }}
                          className="w-full bg-white dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 rounded-xl px-4 py-3 focus:outline-none"
                          placeholder={`Vantagem ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-2 flex justify-between items-center mt-4">
                    <div className="flex gap-4">
                      <div className="flex-grow">
                        <label className="text-[10px] uppercase font-bold text-stone-400 ml-2 mb-1 block">Categoria</label>
                        <select
                          value={editingPricing.category}
                          onChange={e => setEditingPricing({ ...editingPricing, category: e.target.value as 'plan' | 'private' })}
                          className="bg-white dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 rounded-xl px-4 py-3 focus:outline-none"
                        >
                          <option value="plan">Plano Mensal / Avulso</option>
                          <option value="private">Aula Privada</option>
                        </select>
                      </div>
                      <div className="flex items-end pb-3">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={editingPricing.isPopular || false}
                            onChange={e => setEditingPricing({ ...editingPricing, isPopular: e.target.checked })}
                            className="w-5 h-5 rounded border-stone-300 text-rose-500 focus:ring-rose-500"
                          />
                          <span className="text-sm font-bold text-stone-600">Popular</span>
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="md:col-span-2 flex justify-end gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => setEditingPricing(null)}
                      className="px-6 py-2 text-stone-500 font-bold hover:text-stone-800 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="bg-stone-900 dark:bg-white text-white dark:text-stone-900 px-8 py-2 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-all"
                    >
                      {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                      Guardar
                    </button>
                  </div>
                </form>
              </motion.div>
            ) : null}

            {isItemsLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-rose-500" />
              </div>
            ) : (
              <div className="space-y-3">
                {pricing.length > 0 ? (
                  pricing.map(p => (
                    <div key={p.id} className="flex items-center justify-between p-4 bg-stone-50 dark:bg-zinc-800/50 rounded-2xl border border-stone-100 dark:border-zinc-700/50 group">
                      <div className="flex items-center gap-6">
                        <div className="w-16 text-center">
                          <span className="text-xl font-serif font-bold text-rose-500">{p.price.split(' ')[0]}€</span>
                        </div>
                        <div>
                          <p className="font-bold flex items-center gap-2">
                            {p.name}
                            {p.isPopular && <span className="bg-rose-100 text-rose-500 text-[8px] px-2 py-0.5 rounded-full uppercase">Popular</span>}
                          </p>
                          <p className="text-xs text-stone-500 italic">{p.subtitle || (p.category === 'private' ? 'Privada' : 'Plano')}</p>
                        </div>
                      </div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setEditingPricing(p)}
                          className="p-2 hover:bg-stone-200 dark:hover:bg-zinc-700 rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeletePricing(p.id)}
                          className="p-2 hover:bg-rose-100 dark:hover:bg-rose-900/30 text-rose-500 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-stone-400 italic">
                    <Calendar className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    Ainda não existem planos configurados no sistema.
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
