export interface Reward {
  id: number;
  name: string;
  description: string;
  category: 'gift-card' | 'experience' | 'wellness' | 'eco' | 'merchandise';
  pointsRequired: number;
  stock: number;
  maxStock: number;
  redeemed: number;
  popularity: number;
  image: string;
  available: boolean;
  featured: boolean;
}

export const rewards: Reward[] = [
  { id: 1, name: 'Amazon Gift Card ₹500', description: 'Redeem for a ₹500 Amazon gift card. Use it for anything you love on Amazon India.', category: 'gift-card', pointsRequired: 500, stock: 45, maxStock: 50, redeemed: 142, popularity: 98, image: '🎁', available: true, featured: true },
  { id: 2, name: 'Coffee Voucher', description: 'Enjoy a free specialty coffee at any partnered café. Valid for 30 days from redemption.', category: 'experience', pointsRequired: 200, stock: 80, maxStock: 100, redeemed: 234, popularity: 85, image: '☕', available: true, featured: false },
  { id: 3, name: 'Movie Tickets (2)', description: 'Two movie tickets for any film at PVR or INOX. Perfect for a weekend outing with family or friends.', category: 'experience', pointsRequired: 350, stock: 30, maxStock: 40, redeemed: 167, popularity: 92, image: '🎬', available: true, featured: true },
  { id: 4, name: 'Extra Leave Day', description: 'Earn one additional paid leave day to use anytime within the next quarter.', category: 'wellness', pointsRequired: 600, stock: 60, maxStock: 60, redeemed: 89, popularity: 95, image: '🏖️', available: true, featured: true },
  { id: 5, name: 'Wireless Headphones', description: 'Premium Bluetooth over-ear headphones with noise cancellation. Perfect for work from home.', category: 'merchandise', pointsRequired: 2000, stock: 15, maxStock: 20, redeemed: 34, popularity: 88, image: '🎧', available: true, featured: false },
  { id: 6, name: 'Bluetooth Speaker', description: 'Portable waterproof Bluetooth speaker. Great for outdoor activities and travel.', category: 'merchandise', pointsRequired: 1500, stock: 22, maxStock: 25, redeemed: 28, popularity: 78, image: '🔊', available: true, featured: false },
  { id: 7, name: 'Gym Membership (1 Month)', description: 'One month membership at any Cult.fit center. Includes access to all group classes.', category: 'wellness', pointsRequired: 800, stock: 35, maxStock: 40, redeemed: 67, popularity: 82, image: '💪', available: true, featured: false },
  { id: 8, name: 'Plant Kit', description: 'A curated kit with 3 indoor plants, pots, soil, and care instructions. Green your workspace!', category: 'eco', pointsRequired: 300, stock: 50, maxStock: 50, redeemed: 112, popularity: 76, image: '🪴', available: true, featured: false },
  { id: 9, name: 'Eco Backpack', description: 'Sustainable backpack made from recycled materials. Water-resistant with laptop compartment.', category: 'eco', pointsRequired: 1200, stock: 18, maxStock: 25, redeemed: 45, popularity: 74, image: '🎒', available: true, featured: false },
  { id: 10, name: 'Reusable Bottle Premium', description: 'Insulated stainless steel water bottle. Keeps drinks cold for 24h or hot for 12h.', category: 'eco', pointsRequired: 250, stock: 65, maxStock: 80, redeemed: 198, popularity: 80, image: '🍶', available: true, featured: false },
  { id: 11, name: 'Office Merchandise Pack', description: 'Custom EcoSphere t-shirt, mug, notebook, and pen set made from sustainable materials.', category: 'merchandise', pointsRequired: 400, stock: 40, maxStock: 50, redeemed: 78, popularity: 65, image: '👕', available: true, featured: false },
  { id: 12, name: 'Laptop Stand', description: 'Ergonomic bamboo laptop stand for improved posture and comfort during work.', category: 'merchandise', pointsRequired: 900, stock: 25, maxStock: 30, redeemed: 41, popularity: 70, image: '💻', available: true, featured: false },
  { id: 13, name: 'Smart Watch', description: 'Fitness tracker smartwatch with heart rate monitoring, GPS, and 7-day battery life.', category: 'wellness', pointsRequired: 3000, stock: 8, maxStock: 10, redeemed: 12, popularity: 96, image: '⌚', available: true, featured: true },
  { id: 14, name: 'Cycling Helmet', description: 'Safety-certified cycling helmet with ventilation system. Perfect for the green commute.', category: 'eco', pointsRequired: 700, stock: 20, maxStock: 30, redeemed: 33, popularity: 62, image: '⛑️', available: true, featured: false },
  { id: 15, name: 'Organic Gift Box', description: 'Curated box of organic teas, snacks, and wellness products. All sustainably sourced.', category: 'eco', pointsRequired: 550, stock: 30, maxStock: 35, redeemed: 56, popularity: 72, image: '📦', available: true, featured: false },
  { id: 16, name: 'Kindle Paperwhite', description: 'Latest Kindle Paperwhite with adjustable warm light. Thousands of books, zero paper.', category: 'merchandise', pointsRequired: 2500, stock: 10, maxStock: 12, redeemed: 8, popularity: 94, image: '📖', available: true, featured: false },
  { id: 17, name: 'Yoga Mat Premium', description: 'Eco-friendly non-slip yoga mat made from natural rubber. Includes carrying strap.', category: 'wellness', pointsRequired: 450, stock: 28, maxStock: 35, redeemed: 44, popularity: 68, image: '🧘', available: true, featured: false },
  { id: 18, name: 'Charity Donation ₹1000', description: 'We donate ₹1000 to an environmental charity of your choice. You make a difference!', category: 'eco', pointsRequired: 400, stock: 999, maxStock: 999, redeemed: 67, popularity: 86, image: '💚', available: true, featured: false },
];
