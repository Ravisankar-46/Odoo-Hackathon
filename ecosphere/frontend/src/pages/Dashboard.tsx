import { useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import {
  TrendingUp, TrendingDown, Minus, Users, Target, Zap, Award,
  Gift, FileCheck, Leaf, ArrowRight, Clock, ChevronRight,
} from 'lucide-react';
import { dashboardData } from '@/mock/dashboard';
import { departmentLeaderboard } from '@/mock/leaderboard';
import { challenges } from '@/mock/challenges';
import { recentActivities } from '@/mock/notifications';
import { departments } from '@/mock/departments';

function CircularScore({ score, size = 140, strokeWidth = 10 }: { score: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#f1f5f9" strokeWidth={strokeWidth} />
        <circle
          cx={size / 2} cy={size / 2} r={radius} fill="none"
          stroke="url(#scoreGradient)" strokeWidth={strokeWidth}
          strokeDasharray={circumference} strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-gray-900">{score}</span>
        <span className="text-xs text-gray-500 font-medium">out of 100</span>
      </div>
    </div>
  );
}

function KPICard({ icon: Icon, label, value, suffix, trend, trendValue, color }: {
  icon: React.ElementType; label: string; value: string | number; suffix?: string;
  trend: 'up' | 'down' | 'same'; trendValue: string; color: string;
}) {
  return (
    <div className="esg-kpi-card group cursor-default">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-lg ${
          trend === 'up' ? 'text-emerald-700 bg-emerald-50' :
          trend === 'down' ? 'text-red-700 bg-red-50' :
          'text-gray-600 bg-gray-50'
        }`}>
          {trend === 'up' && <TrendingUp className="w-3 h-3" />}
          {trend === 'down' && <TrendingDown className="w-3 h-3" />}
          {trend === 'same' && <Minus className="w-3 h-3" />}
          {trendValue}
        </div>
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900 tracking-tight">{value}{suffix && <span className="text-base font-medium text-gray-500 ml-1">{suffix}</span>}</p>
        <p className="text-sm text-gray-500 mt-0.5">{label}</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState('6m');
  const data = dashboardData;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 right-16 w-32 h-32 bg-white/5 rounded-full translate-y-1/2" />
        <div className="relative">
          <h1 className="text-2xl font-bold">Good morning, Arun! 👋</h1>
          <p className="text-emerald-100 mt-1 text-sm">Here's your ESG overview for Q3 2026</p>
          <div className="flex flex-wrap gap-3 mt-4">
            <button className="bg-white/15 hover:bg-white/25 backdrop-blur px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2">
              <Zap className="w-4 h-4" /> Log Activity
            </button>
            <button className="bg-white/15 hover:bg-white/25 backdrop-blur px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2">
              <Target className="w-4 h-4" /> View Goals
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <KPICard icon={Zap} label="Total ESG Points" value="24,680" trend="up" trendValue="+12%" color="bg-emerald-500" />
        <KPICard icon={Target} label="Challenges Done" value={data.kpi.challengesCompleted} trend="up" trendValue="+8" color="bg-blue-500" />
        <KPICard icon={Leaf} label="Carbon Saved" value={data.kpi.carbonSaved} suffix="Tons" trend="up" trendValue="+2.1t" color="bg-teal-500" />
        <KPICard icon={Users} label="CSR Hours" value={data.kpi.csrHours.toLocaleString()} trend="up" trendValue="+340" color="bg-violet-500" />
        <KPICard icon={Gift} label="Rewards Redeemed" value={data.kpi.rewardsRedeemed} trend="up" trendValue="+18" color="bg-amber-500" />
        <KPICard icon={FileCheck} label="Policies Accepted" value={`${data.kpi.policiesAccepted}%`} trend="up" trendValue="+3%" color="bg-rose-500" />
      </div>

      {/* ESG Score + Monthly Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="esg-card p-6 flex flex-col items-center justify-center">
          <h3 className="esg-section-title mb-4">Company ESG Score</h3>
          <CircularScore score={data.esgScore.overall} />
          <div className="grid grid-cols-3 gap-4 mt-6 w-full">
            <div className="text-center">
              <div className="text-lg font-bold text-emerald-600">{data.esgScore.environmental}</div>
              <div className="text-xs text-gray-500">Environmental</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-blue-600">{data.esgScore.social}</div>
              <div className="text-xs text-gray-500">Social</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-violet-600">{data.esgScore.governance}</div>
              <div className="text-xs text-gray-500">Governance</div>
            </div>
          </div>
        </div>

        <div className="esg-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="esg-section-title">ESG Score Trend</h3>
            <div className="flex bg-gray-100 rounded-lg p-0.5">
              {['1m', '3m', '6m', '1y'].map((r) => (
                <button key={r} onClick={() => setTimeRange(r)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${timeRange === r ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                  {r}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={data.monthlyTrend}>
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[60, 100]} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #f1f5f9', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
              <Area type="monotone" dataKey="score" stroke="#10b981" strokeWidth={2.5} fill="url(#scoreGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Carbon Trend + Participation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="esg-card p-6">
          <h3 className="esg-section-title mb-6">Carbon Trend</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={data.carbonTrend} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #f1f5f9', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="saved" name="Saved (Tons)" fill="#10b981" radius={[6, 6, 0, 0]} />
              <Bar dataKey="emitted" name="Emitted (Tons)" fill="#e2e8f0" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="esg-card p-6">
          <h3 className="esg-section-title mb-6">Participation Growth</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={data.monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #f1f5f9', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
              <Line type="monotone" dataKey="participation" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 4, fill: '#3b82f6' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Department Leaderboard + Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="esg-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="esg-section-title">Department Leaderboard</h3>
            <button className="text-xs font-medium text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
              View All <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-3">Rank</th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-3">Department</th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-3">Score</th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-3">Employees</th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-3">Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {departmentLeaderboard.map((dept) => {
                  const deptInfo = departments.find((d) => d.name === dept.department);
                  return (
                    <tr key={dept.rank} className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3">
                        <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                          dept.rank === 1 ? 'bg-yellow-50 text-yellow-700' :
                          dept.rank === 2 ? 'bg-gray-100 text-gray-600' :
                          dept.rank === 3 ? 'bg-amber-50 text-amber-700' :
                          'bg-gray-50 text-gray-500'
                        }`}>
                          {dept.rank}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: deptInfo?.color || '#6b7280' }} />
                          <span className="text-sm font-medium text-gray-900">{dept.department}</span>
                        </div>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${dept.score}%` }} />
                          </div>
                          <span className="text-sm font-semibold text-gray-900">{dept.score}</span>
                        </div>
                      </td>
                      <td className="py-3 text-sm text-gray-600">{dept.employees}</td>
                      <td className="py-3">
                        <span className={`inline-flex items-center gap-0.5 text-xs font-medium px-2 py-0.5 rounded-full ${
                          dept.trend === 'up' ? 'text-emerald-700 bg-emerald-50' :
                          dept.trend === 'down' ? 'text-red-700 bg-red-50' :
                          'text-gray-600 bg-gray-50'
                        }`}>
                          {dept.trend === 'up' && <TrendingUp className="w-3 h-3" />}
                          {dept.trend === 'down' && <TrendingDown className="w-3 h-3" />}
                          {dept.trend === 'same' && <Minus className="w-3 h-3" />}
                          {dept.change > 0 ? `+${dept.change}` : dept.change}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="esg-card p-6">
          <h3 className="esg-section-title mb-6">Category Breakdown</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={data.categoryBreakdown}
                cx="50%" cy="50%"
                innerRadius={55} outerRadius={85}
                paddingAngle={4}
                dataKey="value"
              >
                {data.categoryBreakdown.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #f1f5f9' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {data.categoryBreakdown.map((cat) => (
              <div key={cat.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: cat.color }} />
                  <span className="text-sm text-gray-600">{cat.name}</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Challenges + Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="esg-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="esg-section-title">Active Challenges</h3>
            <button className="text-xs font-medium text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
              View All <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-3">
            {challenges.filter((c) => c.status === 'active').slice(0, 5).map((ch) => (
              <div key={ch.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors group cursor-pointer">
                <span className="text-2xl">{ch.banner}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{ch.name}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-gray-500">{ch.rewardPoints} pts</span>
                    <span className="text-xs text-gray-500">{ch.participants} joined</span>
                    {ch.remainingDays > 0 && (
                      <span className="text-xs text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {ch.remainingDays}d left
                      </span>
                    )}
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full mt-2 overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${ch.completionPercent}%` }} />
                  </div>
                </div>
                <button className="px-3 py-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all">
                  Join
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="esg-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="esg-section-title">Recent Activities</h3>
            <button className="text-xs font-medium text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
              View All <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-1">
            {recentActivities.map((activity, idx) => (
              <div key={activity.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors relative">
                {idx < recentActivities.length - 1 && (
                  <div className="absolute left-[29px] top-[40px] w-px h-[calc(100%-24px)] bg-gray-100" />
                )}
                <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-sm flex-shrink-0 z-10">
                  {activity.employeeAvatar.length <= 2 && !activity.icon.match(/\p{Emoji}/u) ? (
                    <span className="text-xs font-bold text-gray-600">{activity.employeeAvatar}</span>
                  ) : (
                    <span>{activity.icon}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700">
                    <span className="font-medium text-gray-900">{activity.employee}</span>{' '}
                    {activity.action}{' '}
                    <span className="font-medium text-gray-900">{activity.target}</span>
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
