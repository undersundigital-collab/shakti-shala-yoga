
import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';
import { STUDIO_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 lg:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-rose-500 rounded-full flex items-center justify-center">
              <svg viewBox="0 0 256 256" className="w-[22px] h-[22px] text-white fill-current">
                <path d="M128,200c-15.37,0-40.77-.18-70-17.64S19.31,143,16.28,131.82A7.94,7.94,0,0,1,21.74,122a69.59,69.59,0,0,1,30.82-.64h0c-7.63-23.88-4-42.44-1-51.71A8.2,8.2,0,0,1,61,64.18C68.56,65.79,81.28,70,94.6,80.8v0A108.49,108.49,0,0,0,88,119.18C88,178,128,200,128,200Zm106.26-78a69.59,69.59,0,0,0-30.82-.64h0c7.63-23.88,4-42.44,1-51.71A8.2,8.2,0,0,0,195,64.18c-7.52,1.61-20.24,5.8-33.56,16.62v0A108.49,108.49,0,0,1,168,119.18C168,178,128,200,128,200c15.37,0,40.77-.18,70-17.64s38.69-39.34,41.72-50.54A7.94,7.94,0,0,0,234.26,122Z" opacity="0.2" />
                <path d="M245.83,121.63a15.53,15.53,0,0,0-9.52-7.33,73.51,73.51,0,0,0-22.17-2.22c4-19.85,1-35.55-2.06-44.86a16.15,16.15,0,0,0-18.79-10.88,85.53,85.53,0,0,0-28.55,12.12,94.58,94.58,0,0,0-27.11-33.25,16.05,16.05,0,0,0-19.26,0A94.48,94.48,0,0,0,91.26,68.46,85.53,85.53,0,0,0,62.71,56.34,16.15,16.15,0,0,0,43.92,67.22c-3,9.31-6,25-2.06,44.86a73.51,73.51,0,0,0-22.17,2.22,15.53,15.53,0,0,0-9.52,7.33,16,16,0,0,0-1.6,12.27c3.39,12.57,13.8,36.48,45.33,55.32S113.13,208,128.05,208s42.67,0,74-18.78c31.53-18.84,41.94-42.75,45.33-55.32A16,16,0,0,0,245.83,121.63ZM59.14,72.14a.2.2,0,0,1,.23-.15A70.43,70.43,0,0,1,85.18,83.66,118.65,118.65,0,0,0,80,119.17c0,18.74,3.77,34,9.11,46.28A123.59,123.59,0,0,1,69.57,140C51.55,108.62,55.3,84,59.14,72.14Zm3,103.35C35.47,159.57,26.82,140.05,24,129.7a59.82,59.82,0,0,1,22.5-1.17,129.08,129.08,0,0,0,9.15,19.41,142.28,142.28,0,0,0,34,39.56A114.92,114.92,0,0,1,62.1,175.49ZM128,190.4c-9.33-6.94-32-28.23-32-71.23C96,76.7,118.38,55.24,128,48c9.62,7.26,32,28.72,32,71.19C160,162.17,137.33,183.46,128,190.4ZM170.82,83.66A70.43,70.43,0,0,1,196.63,72a.2.2,0,0,1,.23.15C200.7,84,204.45,108.62,186.43,140a123.32,123.32,0,0,1-19.54,25.48c5.34-12.26,9.11-27.54,9.11-46.28A118.65,118.65,0,0,0,170.82,83.66ZM232,129.72c-2.77,10.25-11.4,29.81-38.09,45.77a114.92,114.92,0,0,1-27.55,12,142.28,142.28,0,0,0,34-39.56,129.08,129.08,0,0,0,9.15-19.41A59.69,59.69,0,0,1,232,129.71Z" />
              </svg>
            </div>
            <span className="text-xl font-serif font-bold tracking-tight text-white">
              {STUDIO_INFO.name}
            </span>
          </div>
          <p className="text-sm leading-relaxed mb-6">
            Um refúgio para o corpo e alma no coração do Algarve. Inspiramos mulheres a encontrarem o seu poder interior através do Yoga e Meditação.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-rose-400 transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-rose-400 transition-colors"><Facebook className="w-5 h-5" /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-serif text-lg mb-6 underline decoration-rose-500 decoration-2 underline-offset-8">Links Rápidos</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#sobre" className="hover:text-white transition-colors">Sobre Nós</a></li>
            <li><a href="#modalidades" className="hover:text-white transition-colors">Modalidades</a></li>
            <li><a href="#horarios" className="hover:text-white transition-colors">Horários</a></li>
            <li><a href="#precario" className="hover:text-white transition-colors">Preços</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-serif text-lg mb-6 underline decoration-rose-500 decoration-2 underline-offset-8">Contacto</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-rose-500 mt-1" />
              <span>{STUDIO_INFO.phone}</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-rose-500 mt-1" />
              <span>{STUDIO_INFO.email}</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-rose-500 mt-1" />
              <span>{STUDIO_INFO.address}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-serif text-lg mb-6 underline decoration-rose-500 decoration-2 underline-offset-8">Localização</h4>
          <div className="rounded-2xl overflow-hidden grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500 h-32 bg-zinc-800 flex items-center justify-center">
            <a
              href={STUDIO_INFO.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase font-bold tracking-widest text-rose-400"
            >
              Ver no Google Maps
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest">
        <p>© 2026 Shakti Shala Quarteira. Todos os direitos reservados.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white">Termos & Condições</a>
          <a href="#" className="hover:text-white">Política de Privacidade</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
