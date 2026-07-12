import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard, Target, Zap, Handshake, FileText, Award,
  Gift, Leaf, Settings, ChevronLeft, ChevronRight, LogOut,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const allNavItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, roles: ['employee', 'manager', 'admin', 'ceo'] },
  { to: '/goals', label: 'Goals', icon: Target, roles: ['employee', 'manager', 'admin', 'ceo'] },
  { to: '/challenges', label: 'Challenges', icon: Zap, roles: ['employee', 'manager', 'admin'] },
  { to: '/csr', label: 'CSR Activities', icon: Handshake, roles: ['employee', 'manager', 'admin'] },
  { to: '/policies', label: 'Policies', icon: FileText, roles: ['employee', 'manager', 'admin'] },
  { to: '/carbon', label: 'Carbon Records', icon: Leaf, roles: ['employee', 'manager', 'admin'] },
  { to: '/badges', label: 'Badges', icon: Award, roles: ['employee', 'manager', 'admin', 'ceo'] },
  { to: '/rewards', label: 'Rewards', icon: Gift, roles: ['employee', 'manager', 'admin'] },
  { to: '/settings', label: 'Settings', icon: Settings, roles: ['admin'] },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();
  const navItems = allNavItems.filter((item) => user && item.roles.includes(user.role));

  return (
    <aside className={cn('h-screen bg-gray-900 text-white flex flex-col transition-all duration-300 ease-in-out sticky top-0 z-30', collapsed ? 'w-[72px]' : 'w-[260px]')}>
      <div className="flex items-center justify-between px-4 h-16 border-b border-gray-800">
        {!collapsed && (
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Leaf className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="text-base font-bold tracking-tight">EcoSphere</span>
          </div>
        )}
        {collapsed && (
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center mx-auto">
            <Leaf className="w-4.5 h-4.5 text-white" />
          </div>
        )}
        <button onClick={() => setCollapsed(!collapsed)} className="p-1.5 rounded-lg hover:bg-gray-800 transition-colors hidden lg:flex">
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <NavLink key={item.to} to={item.to} title={collapsed ? item.label : undefined}
              className={cn('flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group',
                isActive ? 'bg-emerald-500/15 text-emerald-400' : 'text-gray-400 hover:text-white hover:bg-white/5')}>
              <item.icon className={cn('w-5 h-5 flex-shrink-0', isActive ? 'text-emerald-400' : 'text-gray-500 group-hover:text-gray-300')} />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="p-4 mx-2 mb-3 bg-gray-800/50 rounded-xl border border-gray-700/50">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-xs font-medium text-gray-300">ESG Score</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-emerald-400">84</span>
            <span className="text-sm text-gray-500">/100</span>
          </div>
        </div>
      )}

      {!collapsed && (
        <button onClick={logout} className="flex items-center gap-3 px-5 py-3 text-gray-500 hover:text-red-400 transition-colors border-t border-gray-800">
          <LogOut className="w-4 h-4" />
          <span className="text-xs font-medium">Sign Out</span>
        </button>
      )}
    </aside>
  );
}
