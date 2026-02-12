
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';

// Load env from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl!, supabaseAnonKey!);

const initialSchedule = [
    // Segunda
    { day: 'Segunda', time: '17:45 - 18:45', class_name: 'Aerial Yoga I', instructor: 'Tania Soares' },
    { day: 'Segunda', time: '19:00 - 20:00', class_name: 'Vinyasa Flow', instructor: 'Tania Soares' },
    // Terça
    { day: 'Terça', time: '06:15 - 07:15', class_name: 'Hatha Yoga', instructor: 'Tania Soares' },
    { day: 'Terça', time: '09:00 - 10:00', class_name: 'Hatha Yoga', instructor: 'Tania Soares' },
    { day: 'Terça', time: '17:45 - 18:45', class_name: 'Hatha Yoga', instructor: 'Tania Soares' },
    { day: 'Terça', time: '19:00 - 20:00', class_name: 'Hatha Yoga', instructor: 'Tania Soares' },
    // Quarta
    { day: 'Quarta', time: '09:00 - 10:30', class_name: 'Ashtanga Yoga', instructor: 'Tania Soares' },
    { day: 'Quarta', time: '17:45 - 18:45', class_name: 'Aerial Yoga II', instructor: 'Tania Soares' },
    { day: 'Quarta', time: '19:00 - 20:00', class_name: 'Vinyasa Flow', instructor: 'Tania Soares' },
    // Quinta
    { day: 'Quinta', time: '06:15 - 07:15', class_name: 'Hatha Yoga', instructor: 'Tania Soares' },
    { day: 'Quinta', time: '09:00 - 10:00', class_name: 'Hatha Yoga', instructor: 'Tania Soares' },
    { day: 'Quinta', time: '17:45 - 18:45', class_name: 'Hatha Yoga', instructor: 'Tania Soares' },
    { day: 'Quinta', time: '19:00 - 20:00', class_name: 'Hatha Yoga', instructor: 'Tania Soares' },
    // Sexta
    { day: 'Sexta', time: '17:45 - 18:45', class_name: 'Yoga Grávidas', instructor: 'Tania Soares' },
    { day: 'Sexta', time: '19:00 - 20:30', class_name: 'Yin Yoga & Med', instructor: 'Tania Soares' },
    // Sábado
    { day: 'Sábado', time: '08:00 - 09:00', class_name: 'Hatha Yoga', instructor: 'Tania Soares' },
    { day: 'Sábado', time: '09:30 - 10:30', class_name: 'Aerial Yoga II', instructor: 'Tania Soares' },
];

async function seed() {
    console.log('Seeding schedule...');
    const { error } = await supabase
        .from('schedule')
        .insert(initialSchedule);

    if (error) {
        console.error('Error seeding:', error);
    } else {
        console.log('Successfully seeded schedule!');
    }
}

seed();
