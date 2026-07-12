import { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'employee' | 'manager' | 'admin' | 'ceo';

export interface DemoAccount {
  company: string;
  employeeId: string;
  employeeName: string;
  department: string;
  role: UserRole;
}

export interface User {
  id: number;
  name: string;
  initials: string;
  role: UserRole;
  department: string;
  designation: string;
  email: string;
  esgPoints: number;
  badges: string[];
  avatar: string;
}

export const demoAccounts: DemoAccount[] = [
  { company: 'EcoSphere Technologies Pvt Ltd', employeeId: 'EMP001', employeeName: 'Ravi Kumar', department: 'Engineering', role: 'employee' },
  { company: 'EcoSphere Technologies Pvt Ltd', employeeId: 'EMP010', employeeName: 'Priya Sharma', department: 'Human Resources', role: 'manager' },
  { company: 'EcoSphere Technologies Pvt Ltd', employeeId: 'EMP020', employeeName: 'Arun Prakash', department: 'Administration', role: 'admin' },
  { company: 'EcoSphere Technologies Pvt Ltd', employeeId: 'EMP100', employeeName: 'Ananya Rao', department: 'Executive', role: 'ceo' },
];

const personas: Record<UserRole, User> = {
  employee: {
    id: 1, name: 'Ravi Kumar', initials: 'RK', role: 'employee',
    department: 'Engineering', designation: 'Software Engineer',
    email: 'ravi.kumar@ecosphere.tech', esgPoints: 1250,
    badges: ['Green Starter', 'CSR Hero'], avatar: 'RK',
  },
  manager: {
    id: 2, name: 'Priya Sharma', initials: 'PS', role: 'manager',
    department: 'Human Resources', designation: 'ESG Manager',
    email: 'priya.sharma@ecosphere.tech', esgPoints: 1180,
    badges: ['Green Starter', 'CSR Hero', 'Policy Expert'], avatar: 'PS',
  },
  admin: {
    id: 3, name: 'Arun Prakash', initials: 'AP', role: 'admin',
    department: 'Administration', designation: 'System Administrator',
    email: 'arun.prakash@ecosphere.tech', esgPoints: 900,
    badges: ['Green Starter'], avatar: 'AP',
  },
  ceo: {
    id: 4, name: 'Ananya Rao', initials: 'AR', role: 'ceo',
    department: 'Executive', designation: 'Chief Executive Officer',
    email: 'ananya.rao@ecosphere.tech', esgPoints: 0,
    badges: [], avatar: 'AR',
  },
};

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (employeeId: string, employeeName: string, department: string, role: string) => boolean;
  logout: () => void;
  updatePoints: (delta: number) => void;
  addBadge: (badge: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('ecosphere_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (employeeId: string, employeeName: string, department: string, role: string): boolean => {
    const account = demoAccounts.find(
      (a) =>
        a.employeeId.toLowerCase() === employeeId.toLowerCase() &&
        a.employeeName.toLowerCase() === employeeName.toLowerCase() &&
        a.department.toLowerCase() === department.toLowerCase() &&
        a.role === role
    );
    if (!account) return false;

    const persona = personas[account.role];
    setUser(persona);
    localStorage.setItem('ecosphere_user', JSON.stringify(persona));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ecosphere_user');
  };

  const updatePoints = (delta: number) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, esgPoints: prev.esgPoints + delta };
      localStorage.setItem('ecosphere_user', JSON.stringify(updated));
      return updated;
    });
  };

  const addBadge = (badge: string) => {
    setUser((prev) => {
      if (!prev || prev.badges.includes(badge)) return prev;
      const updated = { ...prev, badges: [...prev.badges, badge] };
      localStorage.setItem('ecosphere_user', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, logout, updatePoints, addBadge }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
