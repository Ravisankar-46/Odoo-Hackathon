import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Leaf, Building2, User, IdCard, Users, Shield, ArrowRight, AlertCircle } from 'lucide-react';

const companies = ['EcoSphere Technologies Pvt Ltd'];
const departments = ['Engineering', 'Human Resources', 'Administration', 'Executive', 'Operations', 'Finance', 'Marketing', 'Sustainability'];
const roles = ['Employee', 'ESG Manager', 'Administrator', 'CEO'];

const roleValueMap: Record<string, string> = {
  'Employee': 'employee',
  'ESG Manager': 'manager',
  'Administrator': 'admin',
  'CEO': 'ceo',
};

export default function LoginPage() {
  const { login } = useAuth();
  const [company, setCompany] = useState(companies[0]);
  const [employeeId, setEmployeeId] = useState('');
  const [employeeName, setEmployeeName] = useState('');
  const [department, setDepartment] = useState('');
  const [role, setRole] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [welcomeName, setWelcomeName] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setWelcomeName('');

    if (!employeeId.trim() || !employeeName.trim() || !department || !role) {
      setError('Please fill in all fields to continue.');
      return;
    }

    setLoading(true);

    await new Promise((r) => setTimeout(r, 600));

    const roleValue = roleValueMap[role];
    const account = [{
      company: 'EcoSphere Technologies Pvt Ltd', employeeId: 'EMP001', employeeName: 'Ravi Kumar', department: 'Engineering', role: 'employee',
    }, {
      company: 'EcoSphere Technologies Pvt Ltd', employeeId: 'EMP010', employeeName: 'Priya Sharma', department: 'Human Resources', role: 'manager',
    }, {
      company: 'EcoSphere Technologies Pvt Ltd', employeeId: 'EMP020', employeeName: 'Arun Prakash', department: 'Administration', role: 'admin',
    }, {
      company: 'EcoSphere Technologies Pvt Ltd', employeeId: 'EMP100', employeeName: 'Ananya Rao', department: 'Executive', role: 'ceo',
    }].find(
      (a) =>
        a.employeeId.toLowerCase() === employeeId.trim().toLowerCase() &&
        a.employeeName.toLowerCase() === employeeName.trim().toLowerCase() &&
        a.department.toLowerCase() === department.toLowerCase() &&
        a.role === roleValue
    );

    if (account) {
      setWelcomeName(employeeName.trim());
      await new Promise((r) => setTimeout(r, 1500));
      login(employeeId.trim(), employeeName.trim(), department, roleValue);
    } else {
      setError('Invalid Demo Credentials. Please enter a valid demo account.');
      setLoading(false);
    }
  };

  if (welcomeName) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center animate-in fade-in zoom-in-95">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Leaf className="w-10 h-10 text-emerald-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome {welcomeName}</h1>
          <p className="text-gray-500">Redirecting to your dashboard...</p>
          <div className="mt-6 w-8 h-8 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <div className="flex-1 flex items-center justify-center p-4 lg:p-8">
        <div className="w-full max-w-[420px]">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
              <Leaf className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">EcoSphere ESG</h1>
            <p className="text-gray-500 mt-1 text-sm">Enterprise Sustainability Management</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-gray-400" />
                    Company
                  </div>
                </label>
                <select
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                >
                  {companies.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <IdCard className="w-4 h-4 text-gray-400" />
                    Employee ID
                  </div>
                </label>
                <input
                  type="text"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  placeholder="Enter your employee ID"
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-gray-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4 text-gray-400" />
                    Employee Name
                  </div>
                </label>
                <input
                  type="text"
                  value={employeeName}
                  onChange={(e) => setEmployeeName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-gray-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-gray-400" />
                      Department
                    </div>
                  </label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  >
                    <option value="">Select</option>
                    {departments.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-gray-400" />
                      Role
                    </div>
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  >
                    <option value="">Select</option>
                    {roles.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>

              {error && (
                <div className="flex items-start gap-2.5 p-3 bg-red-50 border border-red-200 rounded-xl">
                  <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-300 text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Continue <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          <p className="text-center text-xs text-gray-400 mt-6">
            Demo Environment - No Password Required
          </p>
        </div>
      </div>

      <div className="hidden lg:flex w-[480px] bg-gradient-to-br from-emerald-500 to-emerald-700 p-10 flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/3 -translate-x-1/4" />
        <div className="relative">
          <div className="w-12 h-12 bg-white/15 backdrop-blur rounded-xl flex items-center justify-center mb-6">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3 leading-tight">
            Enterprise Sustainability<br />Management Platform
          </h2>
          <p className="text-emerald-100 text-sm leading-relaxed">
            Track, manage, and improve your organization's environmental, social, and governance performance with real-time analytics and actionable insights.
          </p>
        </div>
        <div className="relative space-y-5">
          {[
            { value: '25+', label: 'Employees' },
            { value: '8', label: 'Departments' },
            { value: '92', label: 'ESG Score' },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-3">
              <div className="w-1 h-8 bg-white/30 rounded-full" />
              <div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-emerald-200 text-xs">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
