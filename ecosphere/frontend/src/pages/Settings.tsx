import { useState } from 'react';
import { User, Bell, Shield, Palette, Building2, Globe, Users, Award, Gift, Target, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const [notifications, setNotifications] = useState({
    challengeUpdates: true,
    csrReminders: true,
    badgeAchievements: true,
    policyUpdates: true,
    rewardAvailability: false,
    weeklySummary: false,
  });

  if (!user || user.role !== 'admin') {
    return (
      <div className="space-y-6 max-w-3xl">
        <div>
          <h1 className="esg-page-title">Settings</h1>
        </div>
        <div className="esg-card p-12 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-4">
            <Shield className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-sm text-gray-500">Settings are only available to administrators</p>
        </div>
      </div>
    );
  }

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const notificationItems = [
    { key: 'challengeUpdates' as const, label: 'Challenge updates', desc: 'Get notified about new challenges and completions' },
    { key: 'csrReminders' as const, label: 'CSR activity reminders', desc: 'Reminders for upcoming CSR events' },
    { key: 'badgeAchievements' as const, label: 'Badge achievements', desc: 'Celebrate when you earn new badges' },
    { key: 'policyUpdates' as const, label: 'Policy updates', desc: 'New or updated company policies' },
    { key: 'rewardAvailability' as const, label: 'Reward availability', desc: 'Know when new rewards are added' },
    { key: 'weeklySummary' as const, label: 'Weekly ESG summary', desc: 'Receive a weekly digest of your ESG progress' },
  ];

  const adminActions = [
    { icon: Users, label: 'Manage Users', desc: 'Add, edit, or remove user accounts', message: 'User management coming soon' },
    { icon: Gift, label: 'Manage Rewards', desc: 'Create and configure reward items', message: 'Reward management coming soon' },
    { icon: Award, label: 'Manage Badges', desc: 'Design badge criteria and awards', message: 'Badge management coming soon' },
    { icon: Target, label: 'Manage Goals', desc: 'Set and track organizational ESG goals', message: 'Goal management coming soon' },
  ];

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="esg-page-title">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your account and application preferences</p>
      </div>

      {/* Profile */}
      <div className="esg-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <User className="w-5 h-5 text-gray-500" />
          <h3 className="esg-section-title">Profile</h3>
        </div>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-violet-500 rounded-2xl flex items-center justify-center text-white text-xl font-bold">
            {user.initials}
          </div>
          <div>
            <h4 className="text-base font-semibold text-gray-900">{user.name}</h4>
            <p className="text-sm text-gray-500">{user.designation} · {user.department}</p>
            <p className="text-xs text-gray-400">{user.email}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 block">Full Name</label>
            <input type="text" defaultValue={user.name} className="esg-search-input" />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 block">Email</label>
            <input type="email" defaultValue={user.email} className="esg-search-input" />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 block">Department</label>
            <input type="text" defaultValue={user.department} disabled className="esg-search-input opacity-60" />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 block">Designation</label>
            <input type="text" defaultValue={user.designation} disabled className="esg-search-input opacity-60" />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="esg-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <Bell className="w-5 h-5 text-gray-500" />
          <h3 className="esg-section-title">Notifications</h3>
        </div>
        <div className="space-y-4">
          {notificationItems.map((item) => (
            <div key={item.key} className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-gray-900">{item.label}</p>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications[item.key]}
                  onChange={() => toggleNotification(item.key)}
                  className="sr-only peer"
                />
                <div className="w-10 h-5.5 bg-gray-200 peer-focus:ring-2 peer-focus:ring-emerald-500/20 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500" />
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Appearance */}
      <div className="esg-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <Palette className="w-5 h-5 text-gray-500" />
          <h3 className="esg-section-title">Appearance</h3>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-900">Theme</p>
            <p className="text-xs text-gray-500">Select your preferred color theme</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl">
              Light
            </button>
            <button className="px-4 py-2 text-xs font-medium bg-gray-100 text-gray-400 rounded-xl cursor-not-allowed">
              Dark (Coming Soon)
            </button>
          </div>
        </div>
      </div>

      {/* Company Information */}
      <div className="esg-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <Building2 className="w-5 h-5 text-gray-500" />
          <h3 className="esg-section-title">Company Information</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 block">Company Name</label>
            <input type="text" defaultValue="EcoSphere Technologies Pvt Ltd" disabled className="esg-search-input opacity-60" />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 block">Industry</label>
            <input type="text" defaultValue="Technology" disabled className="esg-search-input opacity-60" />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 block">Headquarters</label>
            <input type="text" defaultValue="Chennai, India" disabled className="esg-search-input opacity-60" />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 block">Website</label>
            <input type="text" defaultValue="https://ecosphere.tech" disabled className="esg-search-input opacity-60" />
          </div>
        </div>
      </div>

      {/* Admin Quick Actions */}
      <div className="esg-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <Globe className="w-5 h-5 text-gray-500" />
          <h3 className="esg-section-title">Admin Quick Actions</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {adminActions.map((action) => (
            <button
              key={action.label}
              onClick={() => toast(action.message, 'info')}
              className="flex items-start gap-3 p-4 rounded-xl border border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/50 transition-all text-left"
            >
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <action.icon className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{action.label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{action.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Sign Out */}
      <div className="esg-card p-6">
        <button
          onClick={() => {
            logout();
            toast('Signed out successfully', 'success');
          }}
          className="flex items-center gap-3 px-6 py-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors font-medium text-sm w-full justify-center"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
