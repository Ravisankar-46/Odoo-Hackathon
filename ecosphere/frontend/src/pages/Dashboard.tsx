import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useAppState } from '@/contexts/AppStateContext';
import { useToast } from '@/contexts/ToastContext';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
  TrendingUp, TrendingDown, Minus, Target, Zap, Award,
  Gift, Leaf, Clock, ChevronRight,
} from 'lucide-react';

const departmentScores = [
  { name: 'Engineering', score: 92 },
  { name: 'HR', score: 88 },
  { name: 'Administration', score: 81 },
  { name: 'Finance', score: 79 },
  { name: 'Marketing', score: 84 },
  { name: 'Operations', score: 86 },
  { name: 'Executive', score: 90 },
  { name: 'Sustainability', score: 95 },
];

const carbonTrend = [
  { month: 'Jan', value: 320 },
  { month: 'Feb', value: 300 },
  { month: 'Mar', value: 285 },
  { month: 'Apr', value: 270 },
  { month: 'May', value: 245 },
  { month: 'Jun', value: 230 },
];

const departmentColors: Record<string, string> = {
  Engineering: '#10b981',
  HR: '#3b82f6',
  Administration: '#8b5cf6',
  Finance: '#f59e0b',
  Marketing: '#ec4899',
  Operations: '#06b6d4',
  Executive: '#14b8a6',
  Sustainability: '#22c55e',
};

function KPICard({ icon: Icon, label, value, suffix, trend, trendValue, color }: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  suffix?: string;
  trend: 'up' | 'down' | 'same';
  trendValue: string;
  color: string;
}) {
  return (
    <div className="esg-kpi-card group cursor-default">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color} transition-transform duration-300 group-hover:scale-110`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div
          className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-lg ${
            trend === 'up'
              ? 'text-emerald-700 bg-emerald-50'
              : trend === 'down'
                ? 'text-red-700 bg-red-50'
                : 'text-gray-600 bg-gray-50'
          }`}
        >
          {trend === 'up' && <TrendingUp className="w-3 h-3" />}
          {trend === 'down' && <TrendingDown className="w-3 h-3" />}
          {trend === 'same' && <Minus className="w-3 h-3" />}
          {trendValue}
        </div>
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900 tracking-tight">
          {value}
          {suffix && <span className="text-base font-medium text-gray-500 ml-1">{suffix}</span>}
        </p>
        <p className="text-sm text-gray-500 mt-0.5">{label}</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const { challenges, activities, joinChallenge, addNotification, addActivity } = useAppState();
  const { toast } = useToast();
  const [timeRange, setTimeRange] = useState('6m');

  const isCEO = user?.role === 'ceo';

  const activeChallenges = challenges.filter((c) => c.status === 'active').slice(0, 5);

  const handleJoinChallenge = (challengeId: number, challengeName: string) => {
    if (!user) return;
    joinChallenge(challengeId, user.id);
    toast('Successfully Joined Challenge', 'success');
    addNotification({
      type: 'achievement',
      title: 'Challenge Joined',
      message: `You successfully joined ${challengeName}.`,
      time: 'Just now',
      icon: '🎯',
    });
    addActivity({
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      employee: user.name,
      employeeAvatar: user.initials,
      action: 'joined',
      target: challengeName,
      icon: '🚀',
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 right-16 w-32 h-32 bg-white/5 rounded-full translate-y-1/2" />
        <div className="relative">
          <h1 className="text-2xl font-bold">
            {isCEO ? 'Executive Overview' : `Welcome ${user?.name}`}
          </h1>
          <p className="text-emerald-100 mt-1 text-sm">
            {isCEO
              ? 'Read-only view of company-wide ESG performance'
              : "Here's your ESG overview"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard icon={Target} label="Goals" value={8} trend="up" trendValue="+3" color="bg-emerald-500" />
        <KPICard icon={Award} label="Completed" value={5} trend="up" trendValue="+2" color="bg-blue-500" />
        <KPICard icon={Zap} label="Challenges Joined" value={4} trend="up" trendValue="+1" color="bg-amber-500" />
        <KPICard icon={Leaf} label="CSR Activities" value={3} trend="up" trendValue="+1" color="bg-teal-500" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard icon={Leaf} label="Carbon Saved" value={125} suffix="kg" trend="up" trendValue="+12kg" color="bg-emerald-500" />
        <KPICard icon={Zap} label="ESG Points" value={1250} trend="up" trendValue="+150" color="bg-violet-500" />
        <KPICard icon={Award} label="Badges" value={8} trend="up" trendValue="+2" color="bg-rose-500" />
        <KPICard icon={Gift} label="Rewards Redeemed" value={2} trend="up" trendValue="+1" color="bg-amber-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="esg-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="esg-section-title">Department ESG Score</h3>
          </div>
          <div className="space-y-4">
            {departmentScores.map((dept) => (
              <div key={dept.name}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: departmentColors[dept.name] }}
                    />
                    <span className="text-gray-700 font-medium">{dept.name}</span>
                  </div>
                  <span className="font-semibold text-gray-900">{dept.score}</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${dept.score}%`,
                      backgroundColor: departmentColors[dept.name],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="esg-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="esg-section-title">Carbon Reduction Trend</h3>
            <div className="flex bg-gray-100 rounded-lg p-0.5">
              {['1m', '3m', '6m', '1y'].map((r) => (
                <button
                  key={r}
                  onClick={() => setTimeRange(r)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                    timeRange === r
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={carbonTrend}>
              <defs>
                <linearGradient id="carbonGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                dataKey="month"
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
                contentStyle={{
                  borderRadius: 12,
                  border: '1px solid #f1f5f9',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#10b981"
                strokeWidth={2.5}
                fill="url(#carbonGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="esg-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="esg-section-title">Active Challenges</h3>
            <button className="text-xs font-medium text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
              View All <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-3">
            {activeChallenges.map((ch) => (
              <div
                key={ch.id}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
              >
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
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all"
                      style={{ width: `${ch.completionPercent}%` }}
                    />
                  </div>
                </div>
                <button
                  onClick={() => handleJoinChallenge(ch.id, ch.name)}
                  className="px-3 py-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-emerald-100"
                >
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
            {activities.slice(0, 8).map((activity, idx) => (
              <div
                key={activity.id}
                className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors relative"
              >
                {idx < activities.slice(0, 8).length - 1 && (
                  <div className="absolute left-[29px] top-[40px] w-px h-[calc(100%-24px)] bg-gray-100" />
                )}
                <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-sm flex-shrink-0 z-10">
                  <span className="text-xs font-bold text-gray-600">
                    {activity.employeeAvatar}
                  </span>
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
