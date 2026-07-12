export interface Goal {
  id: number;
  name: string;
  description: string;
  category: 'environmental' | 'social' | 'governance';
  owner: string;
  department: string;
  target: number;
  current: number;
  unit: string;
  deadline: string;
  status: 'on-track' | 'at-risk' | 'achieved' | 'behind';
  priority: 'high' | 'medium' | 'low';
}

export const goals: Goal[] = [
  { id: 1, name: 'Reduce Office Electricity by 15%', description: 'Implement energy-efficient lighting and equipment upgrades across all office locations to reduce overall electricity consumption by 15%.', category: 'environmental', owner: 'Divya Krishnan', department: 'Operations', target: 15, current: 11.2, unit: '%', deadline: '2026-09-30', status: 'on-track', priority: 'high' },
  { id: 2, name: 'Paperless Documentation', description: 'Transition 90% of internal documentation to digital formats and eliminate paper-based workflows in all departments.', category: 'environmental', owner: 'Meera Iyer', department: 'Administration', target: 90, current: 72, unit: '%', deadline: '2026-12-31', status: 'on-track', priority: 'medium' },
  { id: 3, name: 'Green Transportation Adoption', description: 'Encourage employees to use public transport, cycling, or carpooling by providing incentives and infrastructure.', category: 'environmental', owner: 'Ravi Teja', department: 'Operations', target: 60, current: 38, unit: '%', deadline: '2026-11-15', status: 'at-risk', priority: 'high' },
  { id: 4, name: 'Plastic Free Campus', description: 'Eliminate single-use plastics from all office premises including cafeterias, meeting rooms, and common areas.', category: 'environmental', owner: 'Manoj Kumar', department: 'Operations', target: 100, current: 85, unit: '%', deadline: '2026-08-31', status: 'on-track', priority: 'high' },
  { id: 5, name: 'Employee Wellness Initiative', description: 'Launch comprehensive wellness programs covering mental health, fitness, and work-life balance for all employees.', category: 'social', owner: 'Priya Sharma', department: 'Human Resources', target: 80, current: 74, unit: '%', deadline: '2026-10-15', status: 'on-track', priority: 'medium' },
  { id: 6, name: 'Tree Plantation Drive', description: 'Plant 2000 trees across Chennai, Bangalore, Hyderabad and Pune campus locations through organized drives.', category: 'environmental', owner: 'Kavitha Nambiar', department: 'Human Resources', target: 2000, current: 1640, unit: 'trees', deadline: '2026-08-15', status: 'on-track', priority: 'medium' },
  { id: 7, name: 'Water Conservation', description: 'Reduce water consumption by 20% through rainwater harvesting, low-flow fixtures, and employee awareness.', category: 'environmental', owner: 'Manoj Kumar', department: 'Operations', target: 20, current: 12, unit: '%', deadline: '2026-12-31', status: 'behind', priority: 'high' },
  { id: 8, name: 'Carbon Neutral Office', description: 'Achieve carbon neutrality for all four office locations by offsetting emissions through verified carbon credits.', category: 'governance', owner: 'Arun Kumar', department: 'Engineering', target: 100, current: 62, unit: '%', deadline: '2027-03-31', status: 'at-risk', priority: 'high' },
];
