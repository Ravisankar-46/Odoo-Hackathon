import { useState, useMemo } from 'react';
import { Search, FileText, CheckCircle2, Calendar, Shield, BookOpen } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useAppState } from '@/contexts/AppStateContext';
import { useToast } from '@/contexts/ToastContext';

const statusConfig: Record<string, { color: string; label: string }> = {
  active: { color: 'bg-emerald-100 text-emerald-700', label: 'Active' },
  draft: { color: 'bg-amber-100 text-amber-700', label: 'Draft' },
  archived: { color: 'bg-gray-100 text-gray-500', label: 'Archived' },
};

function ProgressCircle({ percentage, size = 56, strokeWidth = 5 }: { percentage: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const color = percentage === 100 ? '#22c55e' : percentage >= 50 ? '#f59e0b' : '#ef4444';

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="currentColor" strokeWidth={strokeWidth} className="text-gray-200" />
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={strokeWidth}
        strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" className="transition-all duration-500" />
    </svg>
  );
}

export default function PoliciesPage() {
  const { user } = useAuth();
  const { policies, acknowledgedPolicies, acknowledgePolicy, addNotification, addActivity } = useAppState();
  const { toast } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const isCEO = user?.role === 'ceo';

  const filtered = useMemo(() => {
    return policies.filter((policy) => {
      const matchesSearch = policy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        policy.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || policy.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter, policies]);

  const isAcknowledged = (policyId: number) => acknowledgedPolicies.includes(policyId);

  const handleAcknowledge = (policyId: number, policyName: string) => {
    if (!user) return;
    acknowledgePolicy(policyId, user.id);
    toast('Policy Acknowledged', 'success');
    addNotification({
      type: 'update',
      title: 'Policy Acknowledged',
      message: `You acknowledged "${policyName}".`,
      time: 'Just now',
      icon: '✅',
    });
    addActivity({
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      employee: user.name,
      employeeAvatar: user.initials,
      action: 'acknowledged',
      target: policyName,
      icon: '✅',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="esg-page-title">Policies</h1>
          <p className="text-sm text-gray-500 mt-1">Review and acknowledge company policies</p>
        </div>
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-gray-400" />
          <span className="text-sm text-gray-500">{policies.length} policies</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search policies..." value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)} className="esg-search-input" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {(['all', 'active', 'draft', 'archived'] as const).map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={statusFilter === s ? 'esg-filter-btn-active' : 'esg-filter-btn'}>
              {s === 'all' ? 'All' : statusConfig[s].label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="esg-card flex flex-col items-center justify-center py-16 px-6">
          <FileText className="w-12 h-12 text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-1">No policies found</h3>
          <p className="text-sm text-gray-500 text-center max-w-sm">Try adjusting your search or filter.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((policy) => {
            const acknowledged = isAcknowledged(policy.id);
            const isActive = policy.status === 'active';
            const showAckButton = isActive && !isCEO && !acknowledged;

            return (
              <div key={policy.id} className="esg-card p-5 hover:shadow-md transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center gap-5">
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-emerald-50 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-base font-semibold text-gray-900">{policy.name}</h3>
                        <span className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full ${statusConfig[policy.status].color}`}>
                          {statusConfig[policy.status].label}
                        </span>
                        {policy.mandatory && (
                          <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full bg-red-100 text-red-700">Mandatory</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 line-clamp-2 mb-2">{policy.description}</p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-400">
                        <span className="flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> v{policy.version}</span>
                        {policy.publishDate && (
                          <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {new Date(policy.publishDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                        )}
                        <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {policy.category}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-4 lg:gap-6 lg:min-w-[200px]">
                    {policy.status !== 'draft' && (
                      <div className="flex items-center gap-3">
                        <ProgressCircle percentage={policy.acknowledgedPercent} />
                        <div className="text-xs text-gray-500">
                          <span className="block font-medium text-gray-700">{policy.acknowledgedCount} employees</span>
                          acknowledged
                        </div>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      {showAckButton && (
                        <button onClick={() => handleAcknowledge(policy.id, policy.name)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors">
                          <CheckCircle2 className="w-4 h-4" /> Acknowledge
                        </button>
                      )}
                      {acknowledged && (
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="w-4 h-4" /> Completed
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
