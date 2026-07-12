export interface Department {
  id: number;
  name: string;
  score: number;
  employees: number;
  color: string;
  icon: string;
}

export const departments: Department[] = [
  { id: 1, name: 'Engineering', score: 91, employees: 148, color: '#10b981', icon: 'Code2' },
  { id: 2, name: 'Human Resources', score: 87, employees: 32, color: '#3b82f6', icon: 'Users' },
  { id: 3, name: 'Operations', score: 85, employees: 66, color: '#8b5cf6', icon: 'Settings' },
  { id: 4, name: 'Finance', score: 81, employees: 39, color: '#f59e0b', icon: 'DollarSign' },
  { id: 5, name: 'Marketing', score: 84, employees: 44, color: '#ec4899', icon: 'Megaphone' },
  { id: 6, name: 'Sales', score: 79, employees: 58, color: '#ef4444', icon: 'TrendingUp' },
  { id: 7, name: 'Administration', score: 76, employees: 24, color: '#6b7280', icon: 'Building2' },
  { id: 8, name: 'Customer Success', score: 83, employees: 17, color: '#14b8a6', icon: 'HeartHandshake' },
];
