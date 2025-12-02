// Import all product images
import appleImg from '@/assets/apple-red.jpg';
import bananaImg from '@/assets/banana.jpg';
import orangeImg from '@/assets/orange.jpg';
import mangoImg from '@/assets/mango.jpg';
import watermelonImg from '@/assets/watermelon.jpg';
import grapesImg from '@/assets/grapes.jpg';
import pomegranateImg from '@/assets/pomegranate.jpg';
import lettuceImg from '@/assets/lettuce.jpg';
import cucumberImg from '@/assets/cucumber.jpg';
import tomatoImg from '@/assets/tomato.jpg';
import capsicumImg from '@/assets/capsicum.jpg';
import carrotImg from '@/assets/carrot.jpg';
import onionImg from '@/assets/onion.jpg';
import potatoImg from '@/assets/potato.jpg';
import spinachImg from '@/assets/spinach.jpg';
import almondsImg from '@/assets/almonds.jpg';
import cashewsImg from '@/assets/cashews.jpg';
import raisinsImg from '@/assets/raisins.jpg';
import datesImg from '@/assets/dates.jpg';
import walnutsImg from '@/assets/walnuts.jpg';
import pistachiosImg from '@/assets/pistachios.jpg';
import figsImg from '@/assets/figs.jpg';
import studentDealImg from '@/assets/student-deal.jpg';

export interface Product {
  id: number;
  name: string;
  price: number;
  unit: string;
  image: string;
  category: 'fruits' | 'salad' | 'dryfruits';
  studentDiscount?: number;
}

export const products: Product[] = [
  // Fresh Fruits
  {
    id: 1,
    name: 'Apple (Red)',
    price: 350,
    unit: 'kg',
    image: appleImg,
    category: 'fruits',
    studentDiscount: 10,
  },
  {
    id: 2,
    name: 'Banana',
    price: 180,
    unit: 'dozen',
    image: bananaImg,
    category: 'fruits',
    studentDiscount: 10,
  },
  {
    id: 3,
    name: 'Orange (Kinnow)',
    price: 220,
    unit: 'kg',
    image: orangeImg,
    category: 'fruits',
    studentDiscount: 10,
  },
  {
    id: 13,
    name: 'Mango',
    price: 450,
    unit: 'kg',
    image: mangoImg,
    category: 'fruits',
    studentDiscount: 10,
  },
  {
    id: 14,
    name: 'Watermelon',
    price: 80,
    unit: 'kg',
    image: watermelonImg,
    category: 'fruits',
    studentDiscount: 10,
  },
  {
    id: 15,
    name: 'Grapes (Green)',
    price: 380,
    unit: 'kg',
    image: grapesImg,
    category: 'fruits',
    studentDiscount: 10,
  },
  {
    id: 16,
    name: 'Pomegranate',
    price: 420,
    unit: 'kg',
    image: pomegranateImg,
    category: 'fruits',
    studentDiscount: 10,
  },
  
  // Salad Greens
  {
    id: 4,
    name: 'Lettuce',
    price: 120,
    unit: 'head',
    image: lettuceImg,
    category: 'salad',
    studentDiscount: 10,
  },
  {
    id: 5,
    name: 'Cucumber',
    price: 90,
    unit: 'kg',
    image: cucumberImg,
    category: 'salad',
    studentDiscount: 10,
  },
  {
    id: 6,
    name: 'Tomato',
    price: 130,
    unit: 'kg',
    image: tomatoImg,
    category: 'salad',
    studentDiscount: 10,
  },
  {
    id: 7,
    name: 'Capsicum (Green)',
    price: 180,
    unit: 'kg',
    image: capsicumImg,
    category: 'salad',
    studentDiscount: 10,
  },
  {
    id: 17,
    name: 'Carrot',
    price: 110,
    unit: 'kg',
    image: carrotImg,
    category: 'salad',
    studentDiscount: 10,
  },
  {
    id: 18,
    name: 'Onion',
    price: 95,
    unit: 'kg',
    image: onionImg,
    category: 'salad',
    studentDiscount: 10,
  },
  {
    id: 19,
    name: 'Potato',
    price: 85,
    unit: 'kg',
    image: potatoImg,
    category: 'salad',
    studentDiscount: 10,
  },
  {
    id: 20,
    name: 'Spinach',
    price: 100,
    unit: 'bunch',
    image: spinachImg,
    category: 'salad',
    studentDiscount: 10,
  },
  
  // Dry Fruits
  {
    id: 8,
    name: 'Almonds (American)',
    price: 1200,
    unit: 'kg',
    image: almondsImg,
    category: 'dryfruits',
    studentDiscount: 10,
  },
  {
    id: 9,
    name: 'Cashews',
    price: 1500,
    unit: 'kg',
    image: cashewsImg,
    category: 'dryfruits',
    studentDiscount: 10,
  },
  {
    id: 10,
    name: 'Raisins (Golden)',
    price: 650,
    unit: 'kg',
    image: raisinsImg,
    category: 'dryfruits',
    studentDiscount: 10,
  },
  {
    id: 11,
    name: 'Dates (Ajwa)',
    price: 1800,
    unit: 'kg',
    image: datesImg,
    category: 'dryfruits',
    studentDiscount: 10,
  },
  {
    id: 21,
    name: 'Walnuts',
    price: 1400,
    unit: 'kg',
    image: walnutsImg,
    category: 'dryfruits',
    studentDiscount: 10,
  },
  {
    id: 22,
    name: 'Pistachios',
    price: 2200,
    unit: 'kg',
    image: pistachiosImg,
    category: 'dryfruits',
    studentDiscount: 10,
  },
  {
    id: 23,
    name: 'Dried Figs',
    price: 900,
    unit: 'kg',
    image: figsImg,
    category: 'dryfruits',
    studentDiscount: 10,
  },
];

export interface Combo {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  items: string[];
  image: string;
}

export const studentCombos: Combo[] = [
  {
    id: 1,
    name: 'Exam Brain Booster',
    description: 'Power up your study sessions!',
    price: 399,
    originalPrice: 550,
    items: ['Almonds 250g', 'Dates 200g', 'Apple 1kg'],
    image: studentDealImg,
  },
  {
    id: 2,
    name: 'Hostel Salad Kit',
    description: 'Fresh & healthy meals made easy',
    price: 249,
    originalPrice: 340,
    items: ['Lettuce 1 head', 'Tomato 1kg', 'Cucumber 1kg'],
    image: lettuceImg,
  },
];
