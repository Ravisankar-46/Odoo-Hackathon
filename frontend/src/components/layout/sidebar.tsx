import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Target,
  Zap,
  Handshake,
  FileText,
  Award,
  Gift,
  Leaf,
  Settings,
} from 'lucide-react'

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/goals', label: 'ESG Goals', icon: Target },
  { to: '/challenges', label: 'Challenges', icon: Zap },
  { to: '/csr', label: 'CSR Activities', icon: Handshake },
  { to: '/policies', label: 'Policies', icon: FileText },
  { to: '/badges', label: 'Badges', icon: Award },
  { to: '/rewards', label: 'Rewards', icon: Gift },
  { to: '/carbon', label: 'Carbon Records', icon: Leaf },
]

export function Sidebar() {
  return (
    <aside className="flex h-screen w-64 flex-col border-r bg-sidebar text-sidebar-foreground">
      <div className="flex h-14 items-center gap-2 border-b border-sidebar-border px-6">
        <Leaf className="h-6 w-6 text-sidebar-primary" />
        <span className="text-lg font-bold">EcoSphere</span>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              )
            }
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-sidebar-border p-3">
        <NavLink
          to="/configuration"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
        >
          <Settings className="h-4 w-4" />
          Configuration
        </NavLink>
      </div>
    </aside>
  )
}
