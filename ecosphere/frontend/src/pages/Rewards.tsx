import { useState, useMemo } from 'react';
import { Search, Gift, Package, Star, CheckCircle2, Clock } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useAppState } from '@/contexts/AppStateContext';
import { useToast } from '@/contexts/ToastContext';

const categoryConfig: Record<string, { color: string; label: string }> = {
  'gift-card': { color: 'bg-pink-50 text-pink-600', label: 'Gift Cards' },
  experience: { color: 'bg-blue-50 text-blue-600', label: 'Experiences' },
  wellness: { color: 'bg-violet-50 text-violet-600', label: 'Wellness' },
  eco: { color: 'bg-emerald-50 text-emerald-600', label: 'Eco-Friendly' },
  merchandise: { color: 'bg-amber-50 text-amber-600', label: 'Merchandise' },
};

type RewardRequestStatus = 'pending' | 'approved' | 'delivered';

interface RewardRequest {
  rewardId: number;
  status: RewardRequestStatus;
}

export default function RewardsPage() {
  const { user, updatePoints } = useAuth();
  const { rewards, redeemReward, addNotification, addActivity } = useAppState();
  const { toast } = useToast();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [requests, setRequests] = useState<RewardRequest[]>([]);

  const isAdmin = user?.role === 'admin';
  const isCEO = user?.role === 'ceo';
  const canRedeem = !isCEO;

  const filtered = useMemo(() => {
    return rewards.filter((r) => {
      const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
      const matchCat = categoryFilter === 'all' || r.category === categoryFilter;
      return matchSearch && matchCat && r.available;
    });
  }, [search, categoryFilter, rewards]);

  const featured = useMemo(() => rewards.filter((r) => r.featured && r.available), [rewards]);

  const getRequestStatus = (rewardId: number): RewardRequestStatus | null => {
    const req = requests.find((r) => r.rewardId === rewardId);
    return req ? req.status : null;
  };

  const handleRedeem = (rewardId: number) => {
    if (!user) return;
    const reward = rewards.find((r) => r.id === rewardId);
    if (!reward) return;

    if (user.esgPoints < reward.pointsRequired) {
      toast('Not enough points!', 'error');
      return;
    }

    const success = redeemReward(reward.id, user.id, reward.pointsRequired);
    if (success) {
      updatePoints(-reward.pointsRequired);
      setRequests((prev) => [...prev, { rewardId, status: 'pending' }]);
      toast('Reward Request Submitted', 'success');
      addNotification({
        title: 'Reward Redeemed',
        message: `You redeemed "${reward.name}" for ${reward.pointsRequired} points`,
        type: 'success',
        time: 'Just now',
        icon: '🎁',
      });
      addActivity({
        employee: user.name,
        employeeAvatar: user.initials,
        action: 'redeemed',
        target: reward.name,
        time: 'Just now',
        icon: '🎁',
      });
    }
  };

  const handleApprove = (rewardId: number) => {
    setRequests((prev) => prev.map((r) => r.rewardId === rewardId ? { ...r, status: 'approved' } : r));
    const reward = rewards.find((r) => r.id === rewardId);
    toast(`Request for "${reward?.name}" approved!`, 'success');
  };

  const handleDeliver = (rewardId: number) => {
    setRequests((prev) => prev.map((r) => r.rewardId === rewardId ? { ...r, status: 'delivered' } : r));
    const reward = rewards.find((r) => r.id === rewardId);
    toast(`"${reward?.name}" delivered successfully!`, 'success');
  };

  const renderRedeemButton = (rewardId: number) => {
    const status = getRequestStatus(rewardId);
    if (!status) {
      return (
        <button onClick={() => handleRedeem(rewardId)}
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium rounded-xl transition-colors">
          Redeem
        </button>
      );
    }

    if (status === 'pending') {
      return (
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 bg-amber-50 text-amber-700 text-xs font-medium rounded-xl border border-amber-200 flex items-center gap-1">
            <Clock className="w-3 h-3" /> Pending
          </span>
          {isAdmin && (
            <button onClick={() => handleApprove(rewardId)}
              className="px-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-xs font-medium rounded-xl transition-colors">
              Approve (Demo)
            </button>
          )}
        </div>
      );
    }

    if (status === 'approved') {
      return (
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 bg-blue-50 text-blue-700 text-xs font-medium rounded-xl border border-blue-200 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Approved
          </span>
          {isAdmin && (
            <button onClick={() => handleDeliver(rewardId)}
              className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-medium rounded-xl transition-colors">
              Deliver
            </button>
          )}
        </div>
      );
    }

    return (
      <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-medium rounded-xl border border-emerald-200 flex items-center gap-1">
        <CheckCircle2 className="w-3 h-3" /> Delivered
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="esg-page-title">Rewards</h1>
          <p className="text-sm text-gray-500 mt-1">Redeem your ESG points for amazing rewards</p>
        </div>
        {user && (
          <div className="esg-card px-4 py-2.5 flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
            <span className="text-lg font-bold text-emerald-600">{user.esgPoints}</span>
            <span className="text-xs text-gray-500">points</span>
          </div>
        )}
      </div>

      {featured.length > 0 && (
        <div>
          <h3 className="esg-section-title mb-3 flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-500 fill-amber-500" /> Featured Rewards
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featured.map((reward) => (
              <div key={reward.id} className="esg-card overflow-hidden group hover:shadow-lg transition-all duration-300 border-amber-100">
                <div className="h-28 bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center text-4xl">
                  {reward.image}
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">{reward.name}</h4>
                  <p className="text-xs text-gray-500 line-clamp-1 mb-3">{reward.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-emerald-600">{reward.pointsRequired} <span className="text-xs font-medium text-gray-500">pts</span></span>
                    {canRedeem && renderRedeemButton(reward.id)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search rewards..." value={search} onChange={(e) => setSearch(e.target.value)} className="esg-search-input" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {(['all', ...Object.keys(categoryConfig)] as const).map((c) => (
            <button key={c} onClick={() => setCategoryFilter(c)}
              className={categoryFilter === c ? 'esg-filter-btn-active' : 'esg-filter-btn'}>
              {c === 'all' ? 'All' : categoryConfig[c as keyof typeof categoryConfig].label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((reward) => (
          <div key={reward.id} className="esg-card overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="h-32 bg-gray-50 flex items-center justify-center text-5xl">
              {reward.image}
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${categoryConfig[reward.category]?.color || 'bg-gray-100 text-gray-600'}`}>
                  {categoryConfig[reward.category]?.label || reward.category}
                </span>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{reward.name}</h3>
              <p className="text-xs text-gray-500 line-clamp-2 mb-4">{reward.description}</p>

              <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                <span className="flex items-center gap-1"><Package className="w-3.5 h-3.5" /> {reward.stock}/{reward.maxStock} in stock</span>
                <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5" /> {reward.redeemed} redeemed</span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div>
                  <span className="text-xl font-bold text-emerald-600">{reward.pointsRequired}</span>
                  <span className="text-xs text-gray-500 ml-1">points</span>
                </div>
                {canRedeem && renderRedeemButton(reward.id)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <Gift className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No rewards found</p>
          <p className="text-sm text-gray-400">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
