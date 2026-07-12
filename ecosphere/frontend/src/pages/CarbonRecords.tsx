import { useState, useMemo } from 'react';
import { Search, Leaf, TrendingDown, TrendingUp, Plus, X } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAuth } from '@/contexts/AuthContext';
import { useAppState } from '@/contexts/AppStateContext';
import { useToast } from '@/contexts/ToastContext';
import { ConfirmDialog } from '@/components/dialog/confirm-dialog';

const categoryConfig = {
  travel: { color: 'bg-blue-50 text-blue-600', label: 'Travel' },
  electricity: { color: 'bg-amber-50 text-amber-600', label: 'Electricity' },
  paper: { color: 'bg-gray-100 text-gray-600', label: 'Paper' },
  water: { color: 'bg-cyan-50 text-cyan-600', label: 'Water' },
  fuel: { color: 'bg-red-50 text-red-600', label: 'Fuel' },
  waste: { color: 'bg-emerald-50 text-emerald-600', label: 'Waste' },
};

const emptyForm = {
  category: 'travel' as 'travel' | 'electricity' | 'paper' | 'water' | 'fuel' | 'waste',
  activity: '',
  quantity: 1,
  unit: '',
  carbonSaved: 0,
};

export default function CarbonRecordsPage() {
  const { user } = useAuth();
  const { carbonRecords, addCarbonRecord, addNotification, addActivity } = useAppState();
  const { toast } = useToast();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const canAdd = user && user.role !== 'ceo';

  const filtered = useMemo(() => {
    return carbonRecords.filter((r) => {
      const matchSearch =
        r.employee.toLowerCase().includes(search.toLowerCase()) ||
        r.activity.toLowerCase().includes(search.toLowerCase());
      const matchCat = categoryFilter === 'all' || r.category === categoryFilter;
      return matchSearch && matchCat;
    });
  }, [search, categoryFilter, carbonRecords]);

  const totalSaved = useMemo(
    () => carbonRecords.reduce((sum, r) => sum + r.carbonSaved, 0).toFixed(1),
    [carbonRecords],
  );
  const totalEmitted = useMemo(
    () => carbonRecords.reduce((sum, r) => sum + r.carbonEmitted, 0).toFixed(1),
    [carbonRecords],
  );

  const categoryData = useMemo(() => {
    const map: Record<string, number> = {};
    carbonRecords.forEach((r) => {
      map[r.category] = (map[r.category] || 0) + r.carbonSaved;
    });
    return Object.entries(map).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value: +value.toFixed(2),
    }));
  }, [carbonRecords]);

  const handleSubmit = () => {
    if (!user) return;
    if (!form.activity.trim() || form.quantity <= 0 || form.carbonSaved <= 0) {
      toast('Please fill in all required fields', 'error');
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    addCarbonRecord({
      date: today,
      employee: user.name,
      employeeId: user.id,
      department: user.department,
      departmentId: 1,
      category: form.category,
      activity: form.activity.trim(),
      quantity: form.quantity,
      unit: form.unit || 'unit',
      carbonSaved: form.carbonSaved,
      carbonEmitted: 0,
    });
    toast('Record Saved Successfully', 'success');
    addNotification({
      title: 'Carbon Record Added',
      message: `You logged "${form.activity.trim()}" saving ${form.carbonSaved} kg CO₂`,
      type: 'achievement',
      time: 'Just now',
      icon: '🌍',
    });
    addActivity({
      employee: user.name,
      employeeAvatar: user.initials,
      action: 'logged',
      target: `${form.carbonSaved} kg carbon saved`,
      time: 'Just now',
      icon: '🌍',
    });
    setForm(emptyForm);
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="esg-page-title">Carbon Records</h1>
          <p className="text-sm text-gray-500 mt-1">
            Track carbon emissions and savings across the organization
          </p>
        </div>
        {canAdd && (
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium rounded-xl transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add Record
          </button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="esg-kpi-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {totalSaved}
                <span className="text-sm font-medium text-gray-500 ml-1">kg</span>
              </p>
              <p className="text-xs text-gray-500">Total Carbon Saved</p>
            </div>
          </div>
        </div>
        <div className="esg-kpi-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {totalEmitted}
                <span className="text-sm font-medium text-gray-500 ml-1">kg</span>
              </p>
              <p className="text-xs text-gray-500">Total Carbon Emitted</p>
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
              <p className="text-xs text-gray-500">Total Records</p>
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
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{ borderRadius: 12, border: '1px solid #f1f5f9' }}
            />
            <Bar dataKey="value" fill="#10b981" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by employee or activity..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="esg-search-input"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {(['all', ...Object.keys(categoryConfig)] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCategoryFilter(c)}
              className={
                categoryFilter === c ? 'esg-filter-btn-active' : 'esg-filter-btn'
              }
            >
              {c === 'all'
                ? 'All'
                : categoryConfig[c as keyof typeof categoryConfig].label}
            </button>
          ))}
        </div>
      </div>

      {/* Records Table */}
      <div className="esg-card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <Leaf className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">No carbon records found</p>
            <p className="text-sm text-gray-400">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50/80 border-b border-gray-100">
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">
                    Date
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">
                    Employee
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">
                    Department
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">
                    Activity
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">
                    Category
                  </th>
                  <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">
                    Saved
                  </th>
                  <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">
                    Emitted
                  </th>
                  <th className="text-center text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.slice(0, 50).map((record) => (
                  <tr
                    key={record.id}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-5 py-3 text-sm text-gray-600">
                      {record.date}
                    </td>
                    <td className="px-5 py-3 text-sm font-medium text-gray-900">
                      {record.employee}
                    </td>
                    <td className="px-5 py-3 text-sm text-gray-600">
                      {record.department}
                    </td>
                    <td className="px-5 py-3 text-sm text-gray-600">
                      {record.activity}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-lg text-xs font-medium ${categoryConfig[record.category].color}`}
                      >
                        {categoryConfig[record.category].label}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-sm text-right font-medium text-emerald-600">
                      {record.carbonSaved} kg
                    </td>
                    <td className="px-5 py-3 text-sm text-right font-medium text-red-500">
                      {record.carbonEmitted > 0
                        ? `${record.carbonEmitted} kg`
                        : '—'}
                    </td>
                    <td className="px-5 py-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-lg text-xs font-medium ${
                          record.status === 'confirmed'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {filtered.length > 50 && (
          <div className="px-5 py-3 border-t border-gray-100 text-center">
            <span className="text-xs text-gray-500">
              Showing 50 of {filtered.length} records
            </span>
          </div>
        )}
      </div>

      {/* Add Record Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => {
              setShowModal(false);
              setForm(emptyForm);
            }}
          />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 mx-4 animate-in zoom-in-95">
            <button
              onClick={() => {
                setShowModal(false);
                setForm(emptyForm);
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Add Carbon Record
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value as typeof form.category,
                    })
                  }
                  className="esg-search-input"
                >
                  {Object.entries(categoryConfig).map(([key, cfg]) => (
                    <option key={key} value={key}>
                      {cfg.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Activity
                </label>
                <input
                  type="text"
                  value={form.activity}
                  onChange={(e) =>
                    setForm({ ...form, activity: e.target.value })
                  }
                  placeholder="e.g. Cycled to office"
                  className="esg-search-input"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Quantity
                  </label>
                  <input
                    type="number"
                    value={form.quantity}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        quantity: parseFloat(e.target.value) || 0,
                      })
                    }
                    min={0}
                    step="0.1"
                    className="esg-search-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Unit
                  </label>
                  <input
                    type="text"
                    value={form.unit}
                    onChange={(e) =>
                      setForm({ ...form, unit: e.target.value })
                    }
                    placeholder="e.g. km, hours, kg"
                    className="esg-search-input"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Carbon Saved (kg CO₂)
                </label>
                <input
                  type="number"
                  value={form.carbonSaved || ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      carbonSaved: parseFloat(e.target.value) || 0,
                    })
                  }
                  min={0}
                  step="0.1"
                  placeholder="0.0"
                  className="esg-search-input"
                />
              </div>
            </div>
            <div className="flex gap-3 justify-end mt-6">
              <button
                onClick={() => {
                  setShowModal(false);
                  setForm(emptyForm);
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 text-sm font-medium text-white bg-emerald-500 hover:bg-emerald-600 rounded-xl transition-colors"
              >
                Submit Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
