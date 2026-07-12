import { useState, useMemo } from 'react';
import { Search, Clock, Users, Zap, Trophy, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useAppState } from '@/contexts/AppStateContext';
import { useToast } from '@/contexts/ToastContext';

const statusConfig: Record<string, { color: string; label: string }> = {
  active: { color: 'bg-emerald-50 text-emerald-700 border border-emerald-200', label: 'Active' },
  upcoming: { color: 'bg-blue-50 text-blue-700 border border-blue-200', label: 'Upcoming' },
  completed: { color: 'bg-gray-100 text-gray-600 border border-gray-200', label: 'Completed' },
};

const difficultyConfig: Record<string, { color: string }> = {
  easy: { color: 'bg-emerald-50 text-emerald-600' },
  medium: { color: 'bg-amber-50 text-amber-600' },
  hard: { color: 'bg-red-50 text-red-600' },
};

export default function ChallengesPage() {
  const { user, updatePoints, addBadge } = useAuth();
  const {
    challenges, joinedChallenges, challengeProgress,
    joinChallenge, updateProgress, completeChallenge,
    addNotification, addActivity, ownedBadges, setOwnedBadges,
  } = useAppState();
  const { toast } = useToast();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [showBadgeAnim, setShowBadgeAnim] = useState(false);

  const isEmployee = user?.role === 'employee';
  const isManager = user?.role === 'manager';
  const isCEO = user?.role === 'ceo';
  const canInteract = !isCEO;

  const filtered = useMemo(() => {
    return challenges.filter((c) => {
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'all' || c.status === statusFilter;
      const matchDiff = difficultyFilter === 'all' || c.difficulty === difficultyFilter;
      return matchSearch && matchStatus && matchDiff;
    });
  }, [search, statusFilter, difficultyFilter, challenges]);

  const hasJoined = (challengeId: number) => joinedChallenges.includes(challengeId);

  const handleJoin = (challengeId: number) => {
    if (!user) return;
    joinChallenge(challengeId, user.id);
    const ch = challenges.find((c) => c.id === challengeId);
    toast('Successfully Joined Challenge', 'success');
    addNotification({
      title: 'Challenge Joined',
      message: `You joined the "${ch?.name}" challenge`,
      type: 'info',
      time: 'Just now',
      icon: '🏆',
    });
    addActivity({
      employee: user.name,
      employeeAvatar: user.initials,
      action: 'joined',
      target: ch?.name || '',
      time: 'Just now',
      icon: '🏆',
    });
  };

  const handleUpdateProgress = (challengeId: number) => {
    if (!user) return;
    const current = challengeProgress[challengeId] || 0;
    const nextStep = current < 25 ? 25 : current < 50 ? 50 : current < 75 ? 75 : 100;
    updateProgress(challengeId, nextStep);
    toast(`Progress updated to ${nextStep}%`, 'success');
  };

  const handleComplete = (challengeId: number) => {
    if (!user) return;
    completeChallenge(challengeId);
    updatePoints(100);

    if (!ownedBadges.includes('Eco Warrior')) {
      setOwnedBadges([...ownedBadges, 'Eco Warrior']);
      addBadge('Eco Warrior');
      setShowBadgeAnim(true);
      setTimeout(() => setShowBadgeAnim(false), 4000);
    }

    const ch = challenges.find((c) => c.id === challengeId);
    toast('Congratulations! You earned the Eco Warrior Badge.', 'success');
    addNotification({
      title: 'Challenge Completed',
      message: `You completed "${ch?.name}" and earned 100 ESG Points!`,
      type: 'achievement',
      time: 'Just now',
      icon: '🎉',
    });
    addActivity({
      employee: user.name,
      employeeAvatar: user.initials,
      action: 'completed',
      target: ch?.name || '',
      time: 'Just now',
      icon: '🎉',
    });
  };

  const renderActions = (ch: (typeof challenges)[0]) => {
    if (ch.status === 'completed') {
      return <span className="px-3 py-1.5 bg-gray-100 text-gray-500 text-xs font-medium rounded-xl">Completed</span>;
    }

    if (ch.status === 'upcoming') {
      return (
        <button disabled className="px-4 py-2 bg-gray-200 text-gray-400 text-xs font-medium rounded-xl cursor-not-allowed flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" /> Starts {new Date(ch.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </button>
      );
    }

    if (!canInteract) return null;

    const joined = hasJoined(ch.id);
    const progress = challengeProgress[ch.id] !== undefined ? challengeProgress[ch.id] : 0;

    if (progress >= 100) {
      return (
        <button
          onClick={() => handleComplete(ch.id)}
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-medium rounded-xl transition-colors flex items-center gap-1.5"
        >
          <CheckCircle2 className="w-3.5 h-3.5" /> Complete
        </button>
      );
    }

    if (joined && progress > 0) {
      return (
        <button
          onClick={() => handleUpdateProgress(ch.id)}
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-xs font-medium rounded-xl transition-colors flex items-center gap-1.5"
        >
          Update Progress ({progress}%)
        </button>
      );
    }

    if (joined) {
      return (
        <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-medium rounded-xl border border-emerald-200 flex items-center gap-1">
          Joined <CheckCircle2 className="w-3 h-3" />
        </span>
      );
    }

    return (
      <button
        onClick={() => handleJoin(ch.id)}
        className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-medium rounded-xl transition-colors flex items-center gap-1.5"
      >
        Join Challenge <ArrowRight className="w-3.5 h-3.5" />
      </button>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="esg-page-title">Challenges</h1>
          <p className="text-sm text-gray-500 mt-1">Participate in ESG challenges and earn rewards</p>
        </div>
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
            {d === 'all' ? 'All Difficulty' : d.charAt(0).toUpperCase() + d.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((ch) => {
          const joined = hasJoined(ch.id);
          const progress = challengeProgress[ch.id] !== undefined ? challengeProgress[ch.id] : (joined ? 0 : ch.completionPercent);

          return (
            <div key={ch.id} className="esg-card overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="h-28 bg-gradient-to-br from-emerald-50 to-teal-100 flex items-center justify-center text-4xl relative">
                {ch.banner}
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${statusConfig[ch.status].color}`}>
                    {statusConfig[ch.status].label}
                  </span>
                  <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${difficultyConfig[ch.difficulty].color}`}>
                    {ch.difficulty.charAt(0).toUpperCase() + ch.difficulty.slice(1)}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-1">{ch.name}</h3>
                <p className="text-xs text-gray-500 line-clamp-2 mb-4">{ch.description}</p>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="flex items-center gap-1.5 text-xs text-gray-600">
                    <Trophy className="w-3.5 h-3.5 text-amber-400" />
                    {ch.rewardPoints} pts
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-600">
                    <Users className="w-3.5 h-3.5 text-gray-400" />
                    {ch.participants}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-600">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    {ch.remainingDays}d
                  </div>
                </div>

                {ch.status === 'active' && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-gray-500">Progress</span>
                      <span className="font-medium text-gray-700">{Math.min(progress, 100)}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full transition-all duration-500 ${progress >= 100 ? 'bg-emerald-500' : 'bg-emerald-400'}`}
                        style={{ width: `${Math.min(progress, 100)}%` }} />
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">
                    {ch.status === 'active' ? `${ch.remainingDays} days left` : ch.status === 'upcoming' ? `Starts ${new Date(ch.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}` : 'Ended'}
                  </span>
                  {renderActions(ch)}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <Zap className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No challenges found</p>
          <p className="text-sm text-gray-400">Try adjusting your search or filters</p>
        </div>
      )}

      {showBadgeAnim && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-2xl p-8 text-center max-w-sm mx-4 animate-in zoom-in-95">
            <div className="w-24 h-24 bg-gradient-to-br from-amber-100 to-yellow-50 rounded-full flex items-center justify-center mx-auto mb-4 ring-4 ring-yellow-200 animate-bounce">
              <span className="text-5xl">🏆</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Congratulations!</h2>
            <p className="text-gray-500 mb-1">You earned the</p>
            <p className="text-lg font-semibold text-emerald-600">Eco Warrior Badge</p>
            <p className="text-sm text-gray-400 mt-2">+100 ESG Points awarded</p>
            <button
              onClick={() => setShowBadgeAnim(false)}
              className="mt-6 px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Awesome!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
