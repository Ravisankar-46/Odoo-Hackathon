export interface Badge {
  id: number;
  name: string;
  description: string;
  category: 'environmental' | 'social' | 'governance';
  level: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
  icon: string;
  pointsRequired: number;
  holders: number;
  earned: boolean;
  earnedDate?: string;
  criteria: string;
}

export const badges: Badge[] = [
  { id: 1, name: 'Green Starter', description: 'Awarded for completing your first sustainability challenge. Welcome to the journey!', category: 'environmental', level: 'bronze', icon: '🌱', pointsRequired: 50, holders: 342, earned: true, earnedDate: '2026-01-20', criteria: 'Complete 1 challenge' },
  { id: 2, name: 'Tree Champion', description: 'Recognized for outstanding contribution to tree plantation drives across company locations.', category: 'environmental', level: 'silver', icon: '🌳', pointsRequired: 200, holders: 186, earned: true, earnedDate: '2026-03-15', criteria: 'Plant 10 trees' },
  { id: 3, name: 'CSR Hero', description: 'Awarded to employees who have volunteered more than 40 hours of CSR activities.', category: 'social', level: 'gold', icon: '🦸', pointsRequired: 500, holders: 98, earned: true, earnedDate: '2026-04-22', criteria: '40+ CSR hours' },
  { id: 4, name: 'Carbon Warrior', description: 'For employees who have personally saved more than 1 ton of carbon emissions through sustainable practices.', category: 'environmental', level: 'gold', icon: '🌍', pointsRequired: 400, holders: 67, earned: false, criteria: 'Save 1 ton CO₂' },
  { id: 5, name: 'Policy Expert', description: 'Awarded for acknowledging all mandatory policies within 7 days of publication.', category: 'governance', level: 'bronze', icon: '📋', pointsRequired: 100, holders: 298, earned: true, earnedDate: '2026-02-10', criteria: 'Acknowledge all policies' },
  { id: 6, name: 'Volunteer Star', description: 'Recognized for participating in 5 or more CSR activities within a single quarter.', category: 'social', level: 'silver', icon: '⭐', pointsRequired: 300, holders: 124, earned: false, criteria: '5+ CSR activities in a quarter' },
  { id: 7, name: 'Eco Leader', description: 'Awarded to department heads whose team achieves the highest ESG score improvement.', category: 'environmental', level: 'platinum', icon: '👑', pointsRequired: 800, holders: 12, earned: false, criteria: 'Team ESG improvement leader' },
  { id: 8, name: 'Earth Guardian', description: 'Reserved for employees who have completed all environmental challenges in a year.', category: 'environmental', level: 'diamond', icon: '💎', pointsRequired: 1500, holders: 5, earned: false, criteria: 'Complete all environmental challenges' },
  { id: 9, name: 'Sustainability Mentor', description: 'Awarded to employees who have mentored at least 5 others in sustainability practices.', category: 'social', level: 'gold', icon: '🎓', pointsRequired: 600, holders: 34, earned: false, criteria: 'Mentor 5+ people' },
  { id: 10, name: 'Zero Waste Hero', description: 'For achieving zero waste at your workstation for 30 consecutive days.', category: 'environmental', level: 'silver', icon: '♻️', pointsRequired: 250, holders: 156, earned: true, earnedDate: '2026-05-18', criteria: '30 days zero waste' },
  { id: 11, name: 'Renewable Champion', description: 'Awarded for actively promoting and adopting renewable energy solutions at work and home.', category: 'environmental', level: 'gold', icon: '⚡', pointsRequired: 450, holders: 45, earned: false, criteria: 'Promote renewable energy' },
  { id: 12, name: 'Green Innovator', description: 'For proposing an ESG improvement idea that gets implemented company-wide.', category: 'environmental', level: 'platinum', icon: '💡', pointsRequired: 750, holders: 18, earned: false, criteria: 'Implement a company-wide green initiative' },
  { id: 13, name: 'Community Builder', description: 'Recognized for organizing or leading community engagement events with 50+ participants.', category: 'social', level: 'silver', icon: '🏘️', pointsRequired: 350, holders: 72, earned: false, criteria: 'Organize event with 50+ people' },
  { id: 14, name: 'Energy Saver', description: 'Awarded for reducing personal energy consumption by 30% compared to the monthly average.', category: 'environmental', level: 'bronze', icon: '🔋', pointsRequired: 150, holders: 210, earned: true, earnedDate: '2026-06-01', criteria: '30% energy reduction' },
  { id: 15, name: 'EcoSphere Legend', description: 'The highest honor in EcoSphere ESG. Awarded to the top 1% ESG performers annually.', category: 'environmental', level: 'diamond', icon: '🏆', pointsRequired: 2000, holders: 3, earned: false, criteria: 'Top 1% annual ESG performer' },
];
