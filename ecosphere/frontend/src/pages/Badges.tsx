import { useState, useMemo } from 'react';
import { Search, Award, Lock, Star } from 'lucide-react';
import { badges } from '@/mock/badges';

const levelConfig = {
  bronze: { class: 'esg-badge-bronze', color: 'text-amber-600', ring: 'ring-amber-200', gradient: 'from-amber-100 to-amber-50' },
  silver: { class: 'esg-badge-silver', color: 'text-gray-500', ring: 'ring-gray-200', gradient: 'from-gray-100 to-gray-50' },
  gold: { class: 'esg-badge-gold', color: 'text-yellow-600', ring: 'ring-yellow-200', gradient: 'from-yellow-100 to-yellow-50' },
  platinum: { class: 'esg-badge-platinum', color: 'text-cyan-600', ring: 'ring-cyan-200', gradient: 'from-cyan-100 to-cyan-50' },
  diamond: { class: 'esg-badge-diamond', color: 'text-purple-600', ring: 'ring-purple-200', gradient: 'from-purple-100 to-purple-50' },
};

const categoryConfig = {
  environmental: 'bg-emerald-50 text-emerald-600',
  social: 'bg-blue-50 text-blue-600',
  governance: 'bg-violet-50 text-violet-600',
};

export default function BadgesPage() {
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [showEarned, setShowEarned] = useState<boolean | null>(null);

  const filtered = useMemo(() => {
    return badges.filter((b) => {
      const matchSearch = b.name.toLowerCase().includes(search.toLowerCase());
      const matchLevel = levelFilter === 'all' || b.level === levelFilter;
      const matchEarned = showEarned === null || b.earned === showEarned;
      return matchSearch && matchLevel && matchEarned;
    });
  }, [search, levelFilter, showEarned]);

  const earnedCount = badges.filter((b) => b.earned).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="esg-page-title">Badges</h1>
          <p className="text-sm text-gray-500 mt-1">Your achievement gallery — {earnedCount}/{badges.length} earned</p>
        </div>
        <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl">
          <Award className="w-5 h-5 text-emerald-500" />
          <span className="text-sm font-semibold text-gray-900">{earnedCount}</span>
          <span className="text-sm text-gray-500">/ {badges.length}</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search badges..." value={search} onChange={(e) => setSearch(e.target.value)} className="esg-search-input" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {(['all', 'bronze', 'silver', 'gold', 'platinum', 'diamond'] as const).map((l) => (
            <button key={l} onClick={() => setLevelFilter(l)}
              className={levelFilter === l ? 'esg-filter-btn-active' : 'esg-filter-btn'}>
              {l === 'all' ? 'All' : l.charAt(0).toUpperCase() + l.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <button onClick={() => setShowEarned(null)}
          className={showEarned === null ? 'esg-filter-btn-active' : 'esg-filter-btn'}>All</button>
        <button onClick={() => setShowEarned(true)}
          className={showEarned === true ? 'esg-filter-btn-active' : 'esg-filter-btn'}>Earned</button>
        <button onClick={() => setShowEarned(false)}
          className={showEarned === false ? 'esg-filter-btn-active' : 'esg-filter-btn'}>Locked</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((badge) => {
          const level = levelConfig[badge.level];
          return (
            <div key={badge.id} className={`esg-card p-6 text-center relative overflow-hidden transition-all duration-300 hover:shadow-lg ${
              !badge.earned ? 'opacity-60 hover:opacity-80' : ''
            }`}>
              {badge.earned && (
                <div className="absolute top-3 right-3">
                  <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                    <Star className="w-3 h-3 text-white fill-white" />
                  </div>
                </div>
              )}
              {!badge.earned && (
                <div className="absolute top-3 right-3">
                  <Lock className="w-4 h-4 text-gray-400" />
                </div>
              )}

              <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${level.gradient} flex items-center justify-center text-4xl mb-4 ring-2 ${level.ring}`}>
                {badge.icon}
              </div>

              <h3 className="text-base font-semibold text-gray-900 mb-1">{badge.name}</h3>
              <p className="text-xs text-gray-500 line-clamp-2 mb-3">{badge.description}</p>

              <div className="flex justify-center gap-2 mb-3">
                <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${level.class} capitalize`}>
                  {badge.level}
                </span>
                <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${categoryConfig[badge.category]}`}>
                  {badge.category}
                </span>
              </div>

              <div className="text-xs text-gray-500 space-y-1">
                <p>{badge.holders} holders</p>
                <p>{badge.pointsRequired} points required</p>
              </div>

              {badge.earned && badge.earnedDate && (
                <p className="text-[11px] text-emerald-600 mt-2 font-medium">Earned on {badge.earnedDate}</p>
              )}

              {!badge.earned && (
                <p className="text-[11px] text-gray-400 mt-2">{badge.criteria}</p>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <Award className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No badges found</p>
          <p className="text-sm text-gray-400">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
