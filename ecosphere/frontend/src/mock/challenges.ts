export interface Challenge {
  id: number;
  name: string;
  description: string;
  banner: string;
  category: 'environmental' | 'social' | 'governance';
  rewardPoints: number;
  difficulty: 'easy' | 'medium' | 'hard';
  participants: number;
  maxParticipants: number;
  completionPercent: number;
  remainingDays: number;
  startDate: string;
  endDate: string;
  status: 'active' | 'upcoming' | 'completed';
}

export const challenges: Challenge[] = [
  { id: 1, name: 'Cycle To Office Week', description: 'Commit to cycling to work for an entire week. Track your distance and earn points for every day you pedal in.', banner: '🚲', category: 'environmental', rewardPoints: 150, difficulty: 'medium', participants: 64, maxParticipants: 100, completionPercent: 72, remainingDays: 3, startDate: '2026-07-07', endDate: '2026-07-13', status: 'active' },
  { id: 2, name: 'Zero Plastic Challenge', description: 'Go one full week without using any single-use plastic items. Document your journey and inspire others.', banner: '♻️', category: 'environmental', rewardPoints: 200, difficulty: 'hard', participants: 89, maxParticipants: 150, completionPercent: 58, remainingDays: 5, startDate: '2026-07-05', endDate: '2026-07-15', status: 'active' },
  { id: 3, name: 'Public Transport Week', description: 'Use public transportation for your daily commute. Share your experience and carbon savings.', banner: '🚌', category: 'environmental', rewardPoints: 120, difficulty: 'easy', participants: 112, maxParticipants: 200, completionPercent: 84, remainingDays: 1, startDate: '2026-07-01', endDate: '2026-07-07', status: 'active' },
  { id: 4, name: 'Switch Off Fridays', description: 'Turn off all non-essential electronics every Friday for the entire month. Track your energy savings.', banner: '💡', category: 'environmental', rewardPoints: 100, difficulty: 'easy', participants: 156, maxParticipants: 200, completionPercent: 90, remainingDays: 2, startDate: '2026-07-03', endDate: '2026-07-10', status: 'active' },
  { id: 5, name: 'Reusable Bottle Challenge', description: 'Use only reusable water bottles for 30 days. Track the number of plastic bottles you avoid.', banner: '🍶', category: 'environmental', rewardPoints: 175, difficulty: 'medium', participants: 134, maxParticipants: 180, completionPercent: 45, remainingDays: 18, startDate: '2026-07-01', endDate: '2026-07-30', status: 'active' },
  { id: 6, name: 'Work From Home Green Day', description: 'Work from home one day per week to reduce commuting emissions. Log your carbon savings.', banner: '🏡', category: 'environmental', rewardPoints: 80, difficulty: 'easy', participants: 201, maxParticipants: 300, completionPercent: 67, remainingDays: 8, startDate: '2026-07-01', endDate: '2026-07-20', status: 'active' },
  { id: 7, name: 'Paperless Meeting Challenge', description: 'Conduct all meetings without printing any documents for two weeks. Use digital tools instead.', banner: '📋', category: 'environmental', rewardPoints: 130, difficulty: 'medium', participants: 98, maxParticipants: 120, completionPercent: 55, remainingDays: 7, startDate: '2026-07-06', endDate: '2026-07-20', status: 'active' },
  { id: 8, name: 'Green Commute Month', description: 'Use eco-friendly commuting options for the entire month of July. Carpool, cycle, walk, or take transit.', banner: '🌿', category: 'environmental', rewardPoints: 250, difficulty: 'hard', participants: 78, maxParticipants: 150, completionPercent: 32, remainingDays: 22, startDate: '2026-07-01', endDate: '2026-07-31', status: 'active' },
  { id: 9, name: 'Digital Cleanup Day', description: 'Delete unused files, emails, and cloud storage to reduce digital carbon footprint. Organize your digital life.', banner: '🗑️', category: 'environmental', rewardPoints: 90, difficulty: 'easy', participants: 167, maxParticipants: 200, completionPercent: 78, remainingDays: 0, startDate: '2026-06-28', endDate: '2026-07-05', status: 'completed' },
  { id: 10, name: 'Energy Saving Week', description: 'Reduce energy consumption at your workstation by 25% through smart practices and awareness.', banner: '⚡', category: 'environmental', rewardPoints: 160, difficulty: 'medium', participants: 143, maxParticipants: 180, completionPercent: 100, remainingDays: 0, startDate: '2026-06-20', endDate: '2026-06-27', status: 'completed' },
  { id: 11, name: 'Walk Instead Of Drive', description: 'Walk to nearby destinations instead of driving for one week. Track your steps and carbon offset.', banner: '🚶', category: 'environmental', rewardPoints: 110, difficulty: 'easy', participants: 0, maxParticipants: 150, completionPercent: 0, remainingDays: 14, startDate: '2026-07-21', endDate: '2026-07-28', status: 'upcoming' },
  { id: 12, name: 'Plant A Tree', description: 'Each participant plants a tree at one of our campus locations. Care for it and watch it grow over the year.', banner: '🌳', category: 'environmental', rewardPoints: 300, difficulty: 'hard', participants: 0, maxParticipants: 100, completionPercent: 0, remainingDays: 21, startDate: '2026-07-25', endDate: '2026-08-10', status: 'upcoming' },
];
