import { useState, useMemo } from 'react';
import { Search, Leaf, TrendingDown, TrendingUp, Filter, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { carbonRecords } from '@/mock/carbon';

const categoryConfig = {
  travel: { color: 'bg-blue-50 text-blue-600', label: 'Travel' },
  electricity: { color: 'bg-amber-50 text-amber-600', label: 'Electricity' },
  paper: { color: 'bg-gray-100 text-gray-600', label: 'Paper' },
  water: { color: 'bg-cyan-50 text-cyan-600', label: 'Water' },
  fuel: { color: 'bg-red-50 text-red-600', label: 'Fuel' },
  waste: { color: 'bg-emerald-50 text-emerald-600', label: 'Waste' },
};

export default function CarbonRecordsPage() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    return carbonRecords.filter((r) => {
      const matchSearch = r.employee.toLowerCase().includes(search.toLowerCase()) || r.activity.toLowerCase().includes(search.toLowerCase());
      const matchCat = categoryFilter === 'all' || r.category === categoryFilter;
      return matchSearch && matchCat;
    });
  }, [search, categoryFilter]);

  const totalSaved = useMemo(() => carbonRecords.reduce((sum, r) => sum + r.carbonSaved, 0).toFixed(1), []);
  const totalEmitted = useMemo(() => carbonRecords.reduce((sum, r) => sum + r.carbonEmitted, 0).toFixed(1), []);
  const confirmedCount = useMemo(() => carbonRecords.filter((r) => r.status === 'confirmed').length, []);

  const categoryData = useMemo(() => {
    const map: Record<string, number> = {};
    carbonRecords.forEach((r) => {
      map[r.category] = (map[r.category] || 0) + r.carbonSaved;
    });
    return Object.entries(map).map(([name, value]) => ({ name: name.charAt(0).toUpperCase() + name.slice(1), value: +value.toFixed(2) }));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="esg-page-title">Carbon Records</h1>
        <p className="text-sm text-gray-500 mt-1">Track carbon emissions and savings across the organization</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="esg-kpi-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{totalSaved}<span className="text-sm font-medium text-gray-500 ml-1">kg</span></p>
              <p className="text-xs text-gray-500">Carbon Saved</p>
            </div>
          </div>
        </div>
        <div className="esg-kpi-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{totalEmitted}<span className="text-sm font-medium text-gray-500 ml-1">kg</span></p>
              <p className="text-xs text-gray-500">Carbon Emitted</p>
            </div>
          </div>
        </div>
        <div className="esg-kpi-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{carbonRecords.length}</p>
              <p className="text-xs text-gray-500">Total Records ({confirmedCount} confirmed)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Chart */}
      <div className="esg-card p-6">
        <h3 className="esg-section-title mb-4">Carbon Saved by Category</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={categoryData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #f1f5f9' }} />
            <Bar dataKey="value" fill="#10b981" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search by employee or activity..." value={search} onChange={(e) => setSearch(e.target.value)} className="esg-search-input" />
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

      {/* Records Table */}
      <div className="esg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100">
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Date</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Employee</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Department</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Activity</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Category</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Saved</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Emitted</th>
                <th className="text-center text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.slice(0, 50).map((record) => (
                <tr key={record.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-5 py-3 text-sm text-gray-600">{record.date}</td>
                  <td className="px-5 py-3 text-sm font-medium text-gray-900">{record.employee}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{record.department}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{record.activity}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${categoryConfig[record.category].color}`}>
                      {categoryConfig[record.category].label}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-sm text-right font-medium text-emerald-600">{record.carbonSaved} kg</td>
                  <td className="px-5 py-3 text-sm text-right font-medium text-red-500">{record.carbonEmitted > 0 ? `${record.carbonEmitted} kg` : '—'}</td>
                  <td className="px-5 py-3 text-center">
                    <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${
                      record.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length > 50 && (
          <div className="px-5 py-3 border-t border-gray-100 text-center">
            <span className="text-xs text-gray-500">Showing 50 of {filtered.length} records</span>
          </div>
        )}
      </div>
    </div>
  );
}
