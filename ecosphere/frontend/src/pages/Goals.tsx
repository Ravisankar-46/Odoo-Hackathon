import { useState, useMemo } from 'react';
import { Search, Filter, TrendingUp, Calendar, User, ChevronDown, CheckCircle2, AlertTriangle, Clock, Target } from 'lucide-react';
import { goals } from '@/mock/goals';

const categoryColors = {
  environmental: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  social: 'bg-blue-50 text-blue-700 border border-blue-200',
  governance: 'bg-violet-50 text-violet-700 border border-violet-200',
};

const statusConfig = {
  'on-track': { color: 'bg-emerald-50 text-emerald-700 border border-emerald-200', icon: CheckCircle2, label: 'On Track' },
  'at-risk': { color: 'bg-amber-50 text-amber-700 border border-amber-200', icon: AlertTriangle, label: 'At Risk' },
  achieved: { color: 'bg-blue-50 text-blue-700 border border-blue-200', icon: CheckCircle2, label: 'Achieved' },
  behind: { color: 'bg-red-50 text-red-700 border border-red-200', icon: Clock, label: 'Behind' },
};

const priorityConfig = {
  high: 'text-red-600 bg-red-50',
  medium: 'text-amber-600 bg-amber-50',
  low: 'text-gray-600 bg-gray-50',
};

function ProgressRing({ percent, size = 60, strokeWidth = 5 }: { percent: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(percent, 100) / 100) * circumference;
  const color = percent >= 80 ? '#10b981' : percent >= 50 ? '#f59e0b' : '#ef4444';

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#f1f5f9" strokeWidth={strokeWidth} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
          className="transition-all duration-700" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-bold text-gray-900">{Math.round(percent)}%</span>
      </div>
    </div>
  );
}

export default function GoalsPage() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    return goals.filter((g) => {
      const matchSearch = g.name.toLowerCase().includes(search.toLowerCase()) || g.department.toLowerCase().includes(search.toLowerCase());
      const matchCat = categoryFilter === 'all' || g.category === categoryFilter;
      const matchStatus = statusFilter === 'all' || g.status === statusFilter;
      return matchSearch && matchCat && matchStatus;
    });
  }, [search, categoryFilter, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="esg-page-title">Goals</h1>
          <p className="text-sm text-gray-500 mt-1">Track and manage ESG sustainability goals</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search goals..." value={search} onChange={(e) => setSearch(e.target.value)} className="esg-search-input" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {(['all', 'environmental', 'social', 'governance'] as const).map((cat) => (
            <button key={cat} onClick={() => setCategoryFilter(cat)}
              className={categoryFilter === cat ? 'esg-filter-btn-active' : 'esg-filter-btn'}>
              {cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {(['all', 'on-track', 'at-risk', 'achieved', 'behind'] as const).map((s) => (
          <button key={s} onClick={() => setStatusFilter(s)}
            className={statusFilter === s ? 'esg-filter-btn-active' : 'esg-filter-btn'}>
            {s === 'all' ? 'All Status' : statusConfig[s].label}
          </button>
        ))}
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((goal) => {
          const percent = Math.round((goal.current / goal.target) * 100);
          const StatusIcon = statusConfig[goal.status].icon;
          return (
            <div key={goal.id} className="esg-card p-5 hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-3">
                <div className="flex gap-2">
                  <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${categoryColors[goal.category]}`}>
                    {goal.category.charAt(0).toUpperCase() + goal.category.slice(1)}
                  </span>
                  <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${priorityConfig[goal.priority]}`}>
                    {goal.priority.charAt(0).toUpperCase() + goal.priority.slice(1)}
                  </span>
                </div>
                <ProgressRing percent={percent} />
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{goal.name}</h3>
              <p className="text-xs text-gray-500 line-clamp-2 mb-3">{goal.description}</p>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-3">
                <div className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(percent, 100)}%`, backgroundColor: percent >= 80 ? '#10b981' : percent >= 50 ? '#f59e0b' : '#ef4444' }} />
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span className="font-medium text-gray-700">{goal.current} / {goal.target} {goal.unit}</span>
                <span>{percent}%</span>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <User className="w-3.5 h-3.5" /> {goal.owner}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <Calendar className="w-3.5 h-3.5" /> {goal.deadline}
                </div>
              </div>
              <div className="flex items-center gap-1.5 mt-2">
                <StatusIcon className="w-3.5 h-3.5" />
                <span className={`text-xs font-medium ${statusConfig[goal.status].color.split(' ')[1]}`}>
                  {statusConfig[goal.status].label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <Target className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No goals found</p>
          <p className="text-sm text-gray-400">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
