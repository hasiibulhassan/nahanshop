
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Potato",
    nameBn: "আলু",
    price: 30,
    unit: "kg",
    unitBn: "কেজি",
    category: "Root",
    image: "https://picsum.photos/seed/potato/400/300",
    description: "তাজা গোল আলু, সরাসরি গ্রাম থেকে সংগৃহীত।"
  },
  {
    id: 2,
    name: "Onion",
    nameBn: "পেঁয়াজ",
    price: 45,
    unit: "kg",
    unitBn: "কেজি",
    category: "Essential",
    image: "https://picsum.photos/seed/onion/400/300",
    description: "দেশী উন্নত মানের লাল পেঁয়াজ।"
  },
  {
    id: 3,
    name: "Tomato",
    nameBn: "টমেটো",
    price: 60,
    unit: "kg",
    unitBn: "কেজি",
    category: "Fruit",
    image: "https://picsum.photos/seed/tomato/400/300",
    description: "গাছ পাকা লাল টমেটো, তরকারিতে দেয় অসাধারণ স্বাদ।"
  },
  {
    id: 4,
    name: "Spinach",
    nameBn: "পালং শাক",
    price: 20,
    unit: "bunch",
    unitBn: "আঁটি",
    category: "Leafy",
    image: "https://picsum.photos/seed/spinach/400/300",
    description: "ভিটামিন সমৃদ্ধ তাজা পালং শাক।"
  },
  {
    id: 5,
    name: "Green Chili",
    nameBn: "কাঁচা মরিচ",
    price: 120,
    unit: "kg",
    unitBn: "কেজি",
    category: "Spices",
    image: "https://picsum.photos/seed/chili/400/300",
    description: "ঝাল ও সুঘ্রাণে অতুলনীয় কাঁচা মরিচ।"
  },
  {
    id: 6,
    name: "Cauliflower",
    nameBn: "ফুলকপি",
    price: 40,
    unit: "piece",
    unitBn: "পিস",
    category: "Winter",
    image: "https://picsum.photos/seed/cauliflower/400/300",
    description: "তাজা শীতকালীন বড় ফুলকপি।"
  }
];
