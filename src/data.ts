import { Dumbbell, HeartPulse, Swords, Timer, Zap, Flame } from 'lucide-react'

export const programs = [
  {
    icon: HeartPulse,
    name: 'Cardio & Conditioning',
    blurb: 'HIIT, rowing and assault-bike intervals engineered to torch fat and build a relentless engine.',
    tags: ['HIIT', 'Endurance', 'Fat Loss'],
    img: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    icon: Swords,
    name: 'MMA & Combat',
    blurb: 'Boxing, Muay Thai and BJJ fundamentals taught by fighters. Spar smart, hit hard, stay sharp.',
    tags: ['Boxing', 'Muay Thai', 'BJJ'],
    img: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1200&q=80',
  },
  {
    icon: Dumbbell,
    name: 'Personal Training',
    blurb: 'One-on-one coaching with a periodised plan, nutrition guidance and weekly accountability.',
    tags: ['1-on-1', 'Strength', 'Nutrition'],
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80',
  },
]

export const trainers = [
  {
    name: 'Marcus Cole',
    role: 'Head Strength Coach',
    spec: 'Powerlifting · Hypertrophy',
    img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Elena Vega',
    role: 'MMA & Conditioning',
    spec: 'Muay Thai · BJJ Purple Belt',
    img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Devon Pierce',
    role: 'Performance Coach',
    spec: 'Athletic Speed · Mobility',
    img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Aisha Rahman',
    role: 'Cardio & HIIT Lead',
    spec: 'Endurance · Fat Loss',
    img: 'https://images.unsplash.com/photo-1609899537878-88d5ba429bdf?auto=format&fit=crop&w=900&q=80',
  },
]

export const plans = [
  {
    name: 'Starter',
    price: 29,
    icon: Timer,
    featured: false,
    perks: ['Full gym floor access', 'Open 5am – 11pm', '2 group classes / week', 'Fitness app tracking'],
  },
  {
    name: 'Performance',
    price: 59,
    icon: Zap,
    featured: true,
    perks: ['Everything in Starter', 'Unlimited group classes', 'Cardio + MMA programs', '1 PT session / month', 'Recovery & sauna access'],
  },
  {
    name: 'Elite',
    price: 99,
    icon: Flame,
    featured: false,
    perks: ['Everything in Performance', '4 PT sessions / month', 'Custom nutrition plan', 'InBody scans monthly', '24/7 access keycard'],
  },
]

export const instagram = [
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=600&q=80',
]

export const stats = [
  { value: '4,800+', label: 'Active Members' },
  { value: '40+', label: 'Weekly Classes' },
  { value: '25', label: 'Expert Coaches' },
  { value: '12', label: 'Years Strong' },
]
