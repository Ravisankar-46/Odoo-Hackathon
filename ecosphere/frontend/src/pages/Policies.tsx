import { useState, useMemo } from 'react';
import { Search, FileText, Download, CheckCircle2, Calendar, Shield, BookOpen } from 'lucide-react';
import { policies } from '@/mock/policies';

const statusConfig = {
  active: { color: 'bg-emerald-50 text-emerald-700 border border-emerald-200', label: 'Active' },
  archived: { color: 'bg-gray-100 text-gray-600 border border-gray-200', label: 'Archived' },
  draft: { color: 'bg-amber-50 text-amber-700 border border-amber-200', label: 'Draft' },
};

const categoryConfig = {
  environmental: { color: 'bg-emerald-50 text-emerald-600' },
  social: { color: 'bg-blue-50 text-blue-600' },
  governance: { color: 'bg-violet-50 text-violet-600' },
};

export default function PoliciesPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    return policies.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'all' || p.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [search, statusFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="esg-page-title">Policies</h1>
        <p className="text-sm text-gray-500 mt-1">Company sustainability and governance policies</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search policies..." value={search} onChange={(e) => setSearch(e.target.value)} className="esg-search-input" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {(['all', 'active', 'archived', 'draft'] as const).map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={statusFilter === s ? 'esg-filter-btn-active' : 'esg-filter-btn'}>
              {s === 'all' ? 'All' : statusConfig[s].label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((policy) => (
          <div key={policy.id} className="esg-card p-6 hover:shadow-md transition-all">
            <div className="flex flex-col lg:flex-row lg:items-center gap-4">
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-6 h-6 text-gray-500" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-base font-semibold text-gray-900">{policy.name}</h3>
                  <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${statusConfig[policy.status].color}`}>
                    {statusConfig[policy.status].label}
                  </span>
                  {policy.mandatory && (
                    <span className="px-2 py-0.5 rounded-lg text-xs font-medium bg-red-50 text-red-600 border border-red-200">
                      Mandatory
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500 line-clamp-1 mb-2">{policy.description}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5" /> Version {policy.version}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> Published {policy.publishDate}
                  </span>
                  <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${categoryConfig[policy.category].color}`}>
                    {policy.category.charAt(0).toUpperCase() + policy.category.slice(1)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="relative w-12 h-12">
                    <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="15" fill="none" stroke="#f1f5f9" strokeWidth="3" />
                      <circle cx="18" cy="18" r="15" fill="none" stroke="#10b981" strokeWidth="3"
                        strokeDasharray={`${policy.acknowledgedPercent * 0.9425} 94.25`}
                        strokeLinecap="round" />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gray-700">
                      {policy.acknowledgedPercent}%
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-500 mt-0.5 block">Acknowledged</span>
                </div>

                <div className="flex flex-col gap-2">
                  <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-medium rounded-xl transition-colors flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Acknowledge
                  </button>
                  <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-medium rounded-xl transition-colors flex items-center gap-1.5">
                    <Download className="w-3.5 h-3.5" /> Download PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No policies found</p>
          <p className="text-sm text-gray-400">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
