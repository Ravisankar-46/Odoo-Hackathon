import { useState, useMemo } from 'react';
import { Search, TrendingUp, Calendar, User, CheckCircle2, Target } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useAppState } from '@/contexts/AppStateContext';
import { useToast } from '@/contexts/ToastContext';

const CATEGORIES = ['all', 'environmental', 'social', 'governance'] as const;

const CATEGORY_COLORS: Record<string, string> = {
  environmental: 'bg-emerald-100 text-emerald-800',
  social: 'bg-blue-100 text-blue-800',
  governance: 'bg-violet-100 text-violet-800',
};

const STATUS_CONFIG: Record<string, { label: string; color: string }> = {
  'on-track': { label: 'On Track', color: 'bg-green-100 text-green-800' },
  'at-risk': { label: 'At Risk', color: 'bg-amber-100 text-amber-800' },
  achieved: { label: 'Achieved', color: 'bg-blue-100 text-blue-800' },
  behind: { label: 'Behind', color: 'bg-red-100 text-red-800' },
};

const PRIORITY_CONFIG: Record<string, string> = {
  high: 'bg-red-100 text-red-800',
  medium: 'bg-amber-100 text-amber-800',
  low: 'bg-gray-100 text-gray-600',
};

function ProgressRing({ percent, size = 100, strokeWidth = 8 }: { percent: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  const color = percent >= 80 ? '#22c55e' : percent >= 50 ? '#f59e0b' : '#ef4444';

  return (
    <svg width={size} height={size} className="rotate-[-90deg] flex-shrink-0">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e5e7eb" strokeWidth={strokeWidth} />
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={strokeWidth}
        strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" className="transition-all duration-500" />
      <text x={size / 2} y={size / 2} textAnchor="middle" dominantBaseline="central"
        className="rotate-[90deg] fill-gray-800 font-bold" style={{ fontSize: size * 0.18 }}>
        {Math.round(percent)}%
      </text>
    </svg>
  );
}

export default function GoalsPage() {
  const { user } = useAuth();
  const { goals, updateGoalProgress } = useAppState();
  const { toast } = useToast();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const isManager = user?.role === 'manager' || user?.role === 'admin';

  const filtered = useMemo(() => {
    return goals.filter((g) => {
      if (search && !g.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (categoryFilter !== 'all' && g.category !== categoryFilter) return false;
      return true;
    });
  }, [goals, search, categoryFilter]);

  const handleUpdateProgress = (goalId: number, target: number) => {
    if (!user) return;
    const goal = goals.find((g) => g.id === goalId);
    if (!goal) return;

    const step = Math.ceil(target / 5);
    const newCurrent = Math.min(goal.current + step, target);
    updateGoalProgress(goalId, newCurrent);

    const percent = Math.round((newCurrent / target) * 100);
    toast(`Progress updated to ${percent}%`, 'success');

    if (newCurrent >= target) {
      toast('Goal Completed!', 'success');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="esg-page-title">ESG Goals</h1>
          <p className="text-sm text-gray-500 mt-1">Track and update progress on sustainability goals</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            className="esg-search-input w-64" placeholder="Search goals..." />
        </div>
        <div className="flex gap-1">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setCategoryFilter(cat)}
              className={`esg-filter-btn rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors ${
                categoryFilter === cat ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 py-16">
          <Target size={48} className="mb-4 text-gray-300" />
          <p className="text-lg font-medium text-gray-500">No goals found</p>
          <p className="mt-1 text-sm text-gray-400">Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((goal) => {
            const percent = goal.target > 0 ? (goal.current / goal.target) * 100 : 0;
            const isCompleted = percent >= 100;
            const status = STATUS_CONFIG[goal.status] || STATUS_CONFIG['on-track'];

            return (
              <div key={goal.id} className="esg-card p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <ProgressRing percent={percent} />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-semibold text-gray-900 truncate">{goal.name}</h3>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium capitalize ${CATEGORY_COLORS[goal.category] || 'bg-gray-100 text-gray-600'}`}>
                        {goal.category}
                      </span>
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium capitalize ${PRIORITY_CONFIG[goal.priority] || 'bg-gray-100 text-gray-600'}`}>
                        {goal.priority} priority
                      </span>
                    </div>
                  </div>
                </div>

                {goal.description && (
                  <p className="text-sm text-gray-500 line-clamp-2 mb-3">{goal.description}</p>
                )}

                <div className="mb-3">
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                    <span>Progress</span>
                    <span className="font-medium text-gray-700">{Math.round(percent)}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(percent, 100)}%`, backgroundColor: percent >= 80 ? '#22c55e' : percent >= 50 ? '#f59e0b' : '#ef4444' }} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <TrendingUp size={13} />
                    <span>{goal.current} / {goal.target} {goal.unit}</span>
                  </div>
                  {goal.owner && (
                    <div className="flex items-center gap-1">
                      <User size={13} />
                      <span className="truncate">{goal.owner}</span>
                    </div>
                  )}
                  {goal.deadline && (
                    <div className="flex items-center gap-1">
                      <Calendar size={13} />
                      <span>{new Date(goal.deadline).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-50">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${status.color}`}>
                    {status.label}
                  </span>
                  {isManager && !isCompleted && (
                    <button onClick={() => handleUpdateProgress(goal.id, goal.target)}
                      className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 hover:border-emerald-300 transition-colors">
                      Update Progress
                    </button>
                  )}
                  {isCompleted && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium bg-emerald-50 text-emerald-700 rounded-full">
                      <CheckCircle2 size={13} /> Completed
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
