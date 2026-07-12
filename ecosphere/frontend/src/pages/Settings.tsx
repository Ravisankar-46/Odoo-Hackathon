import { User, Bell, Shield, Palette, Building2, Globe } from 'lucide-react';

export default function SettingsPage() {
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
          <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center text-white text-xl font-bold">AK</div>
          <div>
            <h4 className="text-base font-semibold text-gray-900">Arun Kumar</h4>
            <p className="text-sm text-gray-500">Senior Developer · Engineering</p>
            <p className="text-xs text-gray-400">arun.kumar@ecosphere.tech</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 block">Full Name</label>
            <input type="text" defaultValue="Arun Kumar" className="esg-search-input" />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 block">Email</label>
            <input type="email" defaultValue="arun.kumar@ecosphere.tech" className="esg-search-input" />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 block">Department</label>
            <input type="text" defaultValue="Engineering" disabled className="esg-search-input opacity-60" />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 block">Designation</label>
            <input type="text" defaultValue="Senior Developer" disabled className="esg-search-input opacity-60" />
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
          {[
            { label: 'Challenge updates', desc: 'Get notified about new challenges and completions', default: true },
            { label: 'CSR activity reminders', desc: 'Reminders for upcoming CSR events', default: true },
            { label: 'Badge achievements', desc: 'Celebrate when you earn new badges', default: true },
            { label: 'Policy updates', desc: 'New or updated company policies', default: true },
            { label: 'Reward availability', desc: 'Know when new rewards are added', default: false },
            { label: 'Weekly ESG summary', desc: 'Receive a weekly digest of your ESG progress', default: false },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-gray-900">{item.label}</p>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked={item.default} className="sr-only peer" />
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
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Theme</p>
              <p className="text-xs text-gray-500">Select your preferred color theme</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl">Light</button>
              <button className="px-4 py-2 text-xs font-medium bg-gray-100 text-gray-400 rounded-xl cursor-not-allowed">Dark (Soon)</button>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Compact Mode</p>
              <p className="text-xs text-gray-500">Reduce spacing for denser information display</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-10 h-5.5 bg-gray-200 peer-focus:ring-2 peer-focus:ring-emerald-500/20 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500" />
            </label>
          </div>
        </div>
      </div>

      {/* Company Info */}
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
    </div>
  );
}
