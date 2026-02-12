
import React from 'react';
import { YogaClass, ScheduleItem, PricingPlan, Testimonial } from './types';

export const STUDIO_INFO = {
  name: "Shakti Shala",
  tagline: "Yoga & Meditação",
  address: "Tv. da Abelheira 3 Bloco A, 8125-507 Quarteira",
  phone: "965 135 523",
  email: "info@shaktishalaquarteira.pt",
  googleMaps: "https://share.google/08dO4QinTu3IRXmWn",
  acuityBooking: "https://agendamentoshaktishala.as.me/schedule/7ba4c792"
};

export const CLASSES: YogaClass[] = [
  {
    id: "1",
    name: "Hatha Yoga",
    description: "Equilíbrio entre corpo e mente através de posturas físicas e respiração consciente.",
    instructor: "Tania Soares",
    duration: "60 min",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600",
    display_order: 1
  },
  {
    id: "2",
    name: "Vinyasa Flow",
    description: "Uma prática dinâmica onde o movimento flui em sincronia com a respiração.",
    instructor: "Tania Soares",
    duration: "60 min",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=600",
    display_order: 2
  },
  {
    id: "3",
    name: "Aerial Yoga",
    description: "Explore a gravidade e o alinhamento usando suspensão em tecidos especiais.",
    instructor: "Tania Soares",
    duration: "60 min",
    image: "https://images.unsplash.com/photo-1510894347713-fc3ed6fdf539?auto=format&fit=crop&q=80&w=600",
    display_order: 3
  },
  {
    id: "4",
    name: "Yin Yoga & Meditação",
    description: "Prática passiva focada nos tecidos profundos e relaxamento meditativo.",
    instructor: "Tania Soares",
    duration: "75 min",
    image: "https://images.unsplash.com/photo-1512438248247-f0f2a5a8b7f0?auto=format&fit=crop&q=80&w=600",
    display_order: 4
  }
];

export const SCHEDULE: ScheduleItem[] = [
  { id: "s1", day: "Segunda", time: "17:45 - 18:45", className: "Aerial Yoga I", instructor: "Tania" },
  { id: "s2", day: "Segunda", time: "19:00 - 20:00", className: "Vinyasa Flow", instructor: "Tania" },
  { id: "s3", day: "Terça", time: "06:15 - 07:15", className: "Hatha Yoga", instructor: "Tania" },
  { id: "s4", day: "Terça", time: "09:00 - 10:00", className: "Hatha Yoga", instructor: "Tania" },
  { id: "s5", day: "Quarta", time: "17:45 - 18:45", className: "Aerial Yoga II", instructor: "Tania" },
  { id: "s6", day: "Quinta", time: "09:00 - 10:00", className: "Hatha Yoga", instructor: "Tania" },
  { id: "s7", day: "Sábado", time: "09:30 - 10:30", className: "Aerial Yoga II", instructor: "Tania" }
];

export const PRICING: PricingPlan[] = [
  {
    id: "p1",
    name: "1x por Semana",
    price: "35€",
    features: ["4 Aulas por mês", "Acesso a todas as modalidades", "Renovação mensal"],
    category: 'plan',
    display_order: 1
  },
  {
    id: "p2",
    name: "Livre Trânsito",
    price: "65€",
    features: ["Aulas ilimitadas", "Acesso a todas as modalidades", "Ideal para praticantes dedicados"],
    isPopular: true,
    category: 'plan',
    display_order: 2
  },
  {
    id: "p3",
    name: "Pack 5 Aulas",
    price: "45€",
    features: ["Validade de 2 meses", "Flexibilidade total", "Sem fidelização mensal"],
    category: 'plan',
    display_order: 3
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Margarida P.",
    role: "Aluna de Hatha Yoga",
    content: "A Shakti Shala tornou-se o meu porto seguro em Quarteira. A Tania ensina com uma alma e paciência incríveis, tornando cada aula uma viagem interior.",
    avatar: "https://i.pravatar.cc/150?img=39",
    rating: 5
  },
  {
    id: "t2",
    name: "Sandra R.",
    role: "Praticante de Yoga Aéreo",
    content: "Nunca pensei que o Yoga Aéreo fosse tão transformador. Perdi o medo das alturas e ganhei uma confiança que levo para o meu dia a dia profissional.",
    avatar: "https://i.pravatar.cc/150?img=20",
    rating: 5
  },
  {
    id: "t3",
    name: "Ana Luísa",
    role: "Aluna Livre Trânsito",
    content: "O ambiente de comunidade feminina aqui é único. Sentimo-nos acolhidas desde o primeiro dia. É muito mais do que exercício físico, é cura.",
    avatar: "https://i.pravatar.cc/150?img=24",
    rating: 5
  }
];
