export interface LeaderboardEntry {
  rank: number;
  employee: string;
  avatar: string;
  department: string;
  departmentId: number;
  esgPoints: number;
  badges: number;
  csrHours: number;
  trend: 'up' | 'down' | 'same';
  trendChange: number;
}

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, employee: 'Rajesh Menon', avatar: 'RM', department: 'Engineering', departmentId: 1, esgPoints: 1280, badges: 8, csrHours: 44, trend: 'up', trendChange: 3 },
  { rank: 2, employee: 'Arun Kumar', avatar: 'AK', department: 'Engineering', departmentId: 1, esgPoints: 1240, badges: 8, csrHours: 42, trend: 'up', trendChange: 1 },
  { rank: 3, employee: 'Rahul Nair', avatar: 'RN', department: 'Engineering', departmentId: 1, esgPoints: 1350, badges: 9, csrHours: 38, trend: 'down', trendChange: 2 },
  { rank: 4, employee: 'Priya Sharma', avatar: 'PS', department: 'Human Resources', departmentId: 2, esgPoints: 1180, badges: 7, csrHours: 56, trend: 'up', trendChange: 5 },
  { rank: 5, employee: 'Amit Patel', avatar: 'AP', department: 'Engineering', departmentId: 1, esgPoints: 1160, badges: 7, csrHours: 28, trend: 'same', trendChange: 0 },
  { rank: 6, employee: 'Naveen Reddy', avatar: 'NR', department: 'Engineering', departmentId: 1, esgPoints: 1190, badges: 7, csrHours: 36, trend: 'up', trendChange: 2 },
  { rank: 7, employee: 'Divya Krishnan', avatar: 'DK', department: 'Operations', departmentId: 3, esgPoints: 1120, badges: 6, csrHours: 48, trend: 'up', trendChange: 4 },
  { rank: 8, employee: 'Vikram Singh', avatar: 'VS', department: 'Engineering', departmentId: 1, esgPoints: 1100, badges: 6, csrHours: 40, trend: 'down', trendChange: 1 },
  { rank: 9, employee: 'Ravi Teja', avatar: 'RT', department: 'Operations', departmentId: 3, esgPoints: 1080, badges: 6, csrHours: 46, trend: 'up', trendChange: 3 },
  { rank: 10, employee: 'Lakshmi Menon', avatar: 'LM', department: 'Customer Success', departmentId: 8, esgPoints: 1060, badges: 5, csrHours: 52, trend: 'same', trendChange: 0 },
  { rank: 11, employee: 'Sneha Patel', avatar: 'SP', department: 'Marketing', departmentId: 5, esgPoints: 1050, badges: 6, csrHours: 44, trend: 'up', trendChange: 1 },
  { rank: 12, employee: 'Swathi Reddy', avatar: 'SRe', department: 'Engineering', departmentId: 1, esgPoints: 1030, badges: 5, csrHours: 34, trend: 'up', trendChange: 2 },
  { rank: 13, employee: 'Gayatri Prasad', avatar: 'GP', department: 'Human Resources', departmentId: 2, esgPoints: 1020, badges: 5, csrHours: 42, trend: 'down', trendChange: 1 },
  { rank: 14, employee: 'Aditya Joshi', avatar: 'AJ', department: 'Engineering', departmentId: 1, esgPoints: 1010, badges: 5, csrHours: 30, trend: 'same', trendChange: 0 },
  { rank: 15, employee: 'Manoj Kumar', avatar: 'MK', department: 'Operations', departmentId: 3, esgPoints: 990, badges: 5, csrHours: 50, trend: 'up', trendChange: 2 },
];

export const departmentLeaderboard = [
  { rank: 1, department: 'Engineering', score: 91, employees: 148, trend: 'up' as const, change: 4 },
  { rank: 2, department: 'Human Resources', score: 87, employees: 32, trend: 'up' as const, change: 2 },
  { rank: 3, department: 'Operations', score: 85, employees: 66, trend: 'up' as const, change: 3 },
  { rank: 4, department: 'Marketing', score: 84, employees: 44, trend: 'down' as const, change: 1 },
  { rank: 5, department: 'Customer Success', score: 83, employees: 17, trend: 'up' as const, change: 5 },
  { rank: 6, department: 'Finance', score: 81, employees: 39, trend: 'same' as const, change: 0 },
  { rank: 7, department: 'Sales', score: 79, employees: 58, trend: 'down' as const, change: 2 },
  { rank: 8, department: 'Administration', score: 76, employees: 24, trend: 'up' as const, change: 1 },
];
