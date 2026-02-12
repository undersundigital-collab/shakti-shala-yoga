
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabaseClient';
import { LogIn, Loader2, AlertCircle } from 'lucide-react';
import { translateAuthError } from '../lib/authUtils';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) throw error;
        } catch (err: any) {
            setError(translateAuthError(err.message));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto px-4 py-20 min-h-[60vh] flex flex-col justify-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-zinc-900 rounded-[32px] p-8 shadow-xl shadow-stone-200/50 dark:shadow-none border border-stone-100 dark:border-zinc-800"
            >
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-rose-50 dark:bg-rose-950/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <LogIn className="w-8 h-8 text-rose-500" />
                    </div>
                    <h2 className="text-2xl font-serif font-bold mb-2">Painel Administrativo</h2>
                    <p className="text-stone-500 dark:text-stone-400 text-sm">Entra com as tuas credenciais para gerir o estúdio.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="text-[10px] uppercase font-bold text-stone-400 ml-2 mb-1 block">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-stone-50 dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-rose-500/20 transition-all font-medium"
                            placeholder="teu@email.com"
                            required
                        />
                    </div>

                    <div>
                        <label className="text-[10px] uppercase font-bold text-stone-400 ml-2 mb-1 block">Palavra-passe</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-stone-50 dark:bg-zinc-800 border border-stone-100 dark:border-zinc-700 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-rose-500/20 transition-all font-medium"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-2 text-rose-500 bg-rose-50 dark:bg-rose-950/20 p-4 rounded-xl text-sm"
                        >
                            <AlertCircle className="w-4 h-4" />
                            <span>{error}</span>
                        </motion.div>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-rose-500 text-white py-5 rounded-[20px] font-bold text-lg hover:bg-rose-600 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-rose-200 dark:shadow-none"
                    >
                        {isLoading ? (
                            <Loader2 className="w-6 h-6 animate-spin" />
                        ) : (
                            'Entrar no Painel'
                        )}
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default Login;
