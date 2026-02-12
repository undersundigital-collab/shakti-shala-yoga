
import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { Theme } from '../types';

interface ThemeToggleProps {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, toggleTheme }) => {
  return (
    <button
      onClick={toggleTheme}
      className="p-3 rounded-full bg-white dark:bg-zinc-800 shadow-lg border border-stone-200 dark:border-zinc-700 hover:scale-110 transition-transform active:scale-95"
      aria-label="Toggle dark mode"
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === 'light' ? 0 : 180 }}
      >
        {theme === 'light' ? (
          <Moon className="w-6 h-6 text-indigo-600" />
        ) : (
          <Sun className="w-6 h-6 text-amber-400" />
        )}
      </motion.div>
    </button>
  );
};

export default ThemeToggle;
