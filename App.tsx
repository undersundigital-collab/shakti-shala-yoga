
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Classes from './components/Classes';
import Schedule from './components/Schedule';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import ThemeToggle from './components/ThemeToggle';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';
import { Theme } from './types';
import { supabase } from './lib/supabaseClient';
import { User } from '@supabase/supabase-js';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState<Theme>('light'); // Forçamos 'light' como padrão
  const [showAdmin, setShowAdmin] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Monitoriza o estado de autenticação
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Monitoriza o URL para detetar a rota administrativa
  useEffect(() => {
    const checkPath = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path === '/shala-admin' || hash === '#shala-admin') {
        setShowAdmin(true);
      } else {
        setShowAdmin(false);
      }
    };

    checkPath();
    window.addEventListener('popstate', checkPath);
    window.addEventListener('hashchange', checkPath);

    return () => {
      window.removeEventListener('popstate', checkPath);
      window.removeEventListener('hashchange', checkPath);
    };
  }, []);

  // Gestão de indexação por motores de busca (SEO Protection)
  useEffect(() => {
    let meta = document.querySelector('meta[name="robots"]');

    if (showAdmin) {
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'robots');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', 'noindex, nofollow');
    } else if (meta) {
      meta.setAttribute('content', 'index, follow');
    }
  }, [showAdmin]);

  // Aplica o tema ao elemento HTML para que o dark mode do Tailwind funcione globalmente
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  if (isLoading) return <LoadingScreen />;

  return (
    <div className="min-h-screen transition-colors duration-500 bg-stone-50 dark:bg-zinc-950 text-stone-900 dark:text-stone-100 selection:bg-rose-200 selection:text-rose-900">
      {!showAdmin && <Header />}

      {showAdmin ? (
        user ? (
          <AdminDashboard />
        ) : (
          <Login />
        )
      ) : (
        <main>
          <Hero />
          <section id="sobre">
            <About />
          </section>
          <section id="modalidades" className="bg-white/30 dark:bg-white/5 backdrop-blur-sm">
            <Classes />
          </section>
          <section id="depoimentos">
            <Testimonials />
          </section>
          <section id="horarios" className="bg-stone-100/50 dark:bg-zinc-900/20">
            <Schedule />
          </section>
          <section id="precario" className="bg-rose-50/50 dark:bg-rose-900/10">
            <Pricing />
          </section>
        </main>
      )}

      {!showAdmin && <Footer />}

      <div className="fixed bottom-8 right-8 z-50">
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>
    </div>
  );
};

export default App;
