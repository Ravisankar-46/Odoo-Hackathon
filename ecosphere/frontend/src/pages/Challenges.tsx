import { useState, useMemo } from 'react';
import { Search, Clock, Users, Zap, Trophy, ArrowRight, Filter } from 'lucide-react';
import { challenges } from '@/mock/challenges';

const statusConfig = {
  active: { color: 'bg-emerald-50 text-emerald-700 border border-emerald-200', label: 'Active' },
  upcoming: { color: 'bg-blue-50 text-blue-700 border border-blue-200', label: 'Upcoming' },
  completed: { color: 'bg-gray-100 text-gray-600 border border-gray-200', label: 'Completed' },
};

const difficultyConfig = {
  easy: { color: 'bg-emerald-50 text-emerald-600', label: 'Easy' },
  medium: { color: 'bg-amber-50 text-amber-600', label: 'Medium' },
  hard: { color: 'bg-red-50 text-red-600', label: 'Hard' },
};

export default function ChallengesPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    return challenges.filter((c) => {
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'all' || c.status === statusFilter;
      const matchDiff = difficultyFilter === 'all' || c.difficulty === difficultyFilter;
      return matchSearch && matchStatus && matchDiff;
    });
  }, [search, statusFilter, difficultyFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="esg-page-title">Challenges</h1>
        <p className="text-sm text-gray-500 mt-1">Join sustainability challenges and earn ESG points</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search challenges..." value={search} onChange={(e) => setSearch(e.target.value)} className="esg-search-input" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {(['all', 'active', 'upcoming', 'completed'] as const).map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={statusFilter === s ? 'esg-filter-btn-active' : 'esg-filter-btn'}>
              {s === 'all' ? 'All' : statusConfig[s].label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {(['all', 'easy', 'medium', 'hard'] as const).map((d) => (
          <button key={d} onClick={() => setDifficultyFilter(d)}
            className={difficultyFilter === d ? 'esg-filter-btn-active' : 'esg-filter-btn'}>
            {d === 'all' ? 'All Difficulties' : difficultyConfig[d].label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((challenge) => (
          <div key={challenge.id} className="esg-card overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="h-36 bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center text-5xl relative">
              {challenge.banner}
              <div className="absolute top-3 left-3 flex gap-1.5">
                <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${statusConfig[challenge.status].color}`}>
                  {statusConfig[challenge.status].label}
                </span>
                <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${difficultyConfig[challenge.difficulty].color}`}>
                  {difficultyConfig[challenge.difficulty].label}
                </span>
              </div>
              {challenge.status === 'active' && challenge.remainingDays > 0 && (
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2.5 py-1 rounded-lg flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-500" />
                  <span className="text-xs font-semibold text-gray-700">{challenge.remainingDays}d left</span>
                </div>
              )}
            </div>
            <div className="p-5">
              <h3 className="text-base font-semibold text-gray-900 mb-1">{challenge.name}</h3>
              <p className="text-xs text-gray-500 line-clamp-2 mb-4">{challenge.description}</p>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-emerald-600">
                    <Zap className="w-3.5 h-3.5" />
                    <span className="text-sm font-bold">{challenge.rewardPoints}</span>
                  </div>
                  <span className="text-[10px] text-gray-500">Points</span>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-blue-600">
                    <Users className="w-3.5 h-3.5" />
                    <span className="text-sm font-bold">{challenge.participants}</span>
                  </div>
                  <span className="text-[10px] text-gray-500">Joined</span>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-violet-600">
                    <Trophy className="w-3.5 h-3.5" />
                    <span className="text-sm font-bold">{challenge.completionPercent}%</span>
                  </div>
                  <span className="text-[10px] text-gray-500">Done</span>
                </div>
              </div>

              {challenge.status === 'active' && (
                <>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-4">
                    <div className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full transition-all duration-700"
                      style={{ width: `${challenge.completionPercent}%` }} />
                  </div>
                  <button className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium rounded-xl transition-colors flex items-center justify-center gap-2 group-hover:shadow-md">
                    Join Challenge <ArrowRight className="w-4 h-4" />
                  </button>
                </>
              )}
              {challenge.status === 'upcoming' && (
                <div className="w-full py-2.5 bg-gray-100 text-gray-500 text-sm font-medium rounded-xl text-center">
                  Starts {challenge.startDate}
                </div>
              )}
              {challenge.status === 'completed' && (
                <div className="w-full py-2.5 bg-blue-50 text-blue-600 text-sm font-medium rounded-xl text-center">
                  Completed
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <Zap className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No challenges found</p>
          <p className="text-sm text-gray-400">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
