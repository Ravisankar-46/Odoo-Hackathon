import { useState, useMemo } from 'react';
import { Search, Calendar, MapPin, Users, Clock, ArrowRight, Handshake, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useAppState } from '@/contexts/AppStateContext';
import { useToast } from '@/contexts/ToastContext';

const statusConfig = {
  upcoming: { color: 'bg-blue-50 text-blue-700 border border-blue-200', label: 'Upcoming' },
  ongoing: { color: 'bg-emerald-50 text-emerald-700 border border-emerald-200', label: 'Ongoing' },
  completed: { color: 'bg-gray-100 text-gray-600 border border-gray-200', label: 'Completed' },
};

const categoryConfig = {
  community: { color: 'bg-pink-50 text-pink-600', label: 'Community' },
  environment: { color: 'bg-emerald-50 text-emerald-600', label: 'Environment' },
  education: { color: 'bg-blue-50 text-blue-600', label: 'Education' },
  health: { color: 'bg-red-50 text-red-600', label: 'Health' },
};

const CSR_POINTS = 50;

export default function CSRPage() {
  const { user, updatePoints } = useAuth();
  const {
    csrActivities, registeredCSR, csrAttendance,
    registerCSR, markAttendance,
    addNotification, addActivity, ownedBadges, setOwnedBadges,
  } = useAppState();
  const { toast } = useToast();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [attendedActivities, setAttendedActivities] = useState<number[]>([]);

  const filtered = useMemo(() => {
    return csrActivities.filter((a) => {
      const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.location.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'all' || a.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [search, statusFilter, csrActivities]);

  const handleRegister = (activityId: number, activityName: string) => {
    if (!user) return;
    registerCSR(activityId, user.id);
    toast('Registered Successfully', 'success');
    addNotification({
      type: 'update',
      title: 'CSR Registration',
      message: `You registered for ${activityName}`,
      time: 'Just now',
      icon: '🤝',
    });
    addActivity({
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      employee: user.name,
      employeeAvatar: user.initials,
      action: 'registered for',
      target: activityName,
      icon: '🤝',
    });
  };

  const handleMarkAttendance = (activityId: number, activityName: string) => {
    if (!user) return;
    markAttendance(activityId, user.id);
    setAttendedActivities((prev) => [...prev, activityId]);
    updatePoints(CSR_POINTS);
    toast(`Attendance marked! +${CSR_POINTS} ESG Points awarded`, 'success');
    addNotification({
      type: 'update',
      title: 'Attendance Marked',
      message: `Attendance marked for ${activityName}. +${CSR_POINTS} ESG Points!`,
      time: 'Just now',
      icon: '✅',
    });
    addActivity({
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      employee: user.name,
      employeeAvatar: user.initials,
      action: 'attended',
      target: activityName,
      icon: '✅',
    });
  };

  const isCEO = user?.role === 'ceo';

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="esg-page-title">CSR Activities</h1>
          <p className="text-sm text-gray-500 mt-1">Corporate social responsibility events and volunteer opportunities</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search activities..." value={search} onChange={(e) => setSearch(e.target.value)} className="esg-search-input" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {(['all', 'upcoming', 'ongoing', 'completed'] as const).map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={statusFilter === s ? 'esg-filter-btn-active' : 'esg-filter-btn'}>
              {s === 'all' ? 'All' : statusConfig[s].label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((activity) => {
          const seatsPercent = Math.round((activity.volunteers / activity.seats) * 100);
          const seatsLeft = activity.seats - activity.volunteers;
          const isRegistered = registeredCSR.includes(activity.id);
          const isAttended = attendedActivities.includes(activity.id);
          const isUpcomingOrOngoing = activity.status === 'upcoming' || activity.status === 'ongoing';

          return (
            <div key={activity.id} className="esg-card overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="h-28 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-4xl relative">
                {activity.image}
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${statusConfig[activity.status].color}`}>
                    {statusConfig[activity.status].label}
                  </span>
                  <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${categoryConfig[activity.category].color}`}>
                    {categoryConfig[activity.category].label}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-1">{activity.name}</h3>
                <p className="text-xs text-gray-500 line-clamp-2 mb-4">{activity.description}</p>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Calendar className="w-3.5 h-3.5 text-gray-400" />
                    {new Date(activity.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                    <span className="truncate">{activity.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Users className="w-3.5 h-3.5 text-gray-400" />
                    {activity.volunteers}/{activity.seats} volunteers
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    {activity.csrHours} CSR hours
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-gray-500">Seats filled</span>
                    <span className="font-medium text-gray-700">{seatsPercent}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${seatsPercent}%` }} />
                  </div>
                  <p className="text-[11px] text-gray-400 mt-1">{seatsLeft} seats remaining</p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">by {activity.organizer}</span>

                  {!isCEO && isUpcomingOrOngoing && !isRegistered && (
                    <button onClick={() => handleRegister(activity.id, activity.name)}
                      className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-medium rounded-xl transition-colors flex items-center gap-1.5">
                      Register <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {isRegistered && !isAttended && activity.status !== 'completed' && (
                    <span className="px-3 py-1.5 bg-amber-50 text-amber-700 text-xs font-medium rounded-xl border border-amber-200">
                      Attendance: Pending
                    </span>
                  )}

                  {isRegistered && !isAttended && activity.status === 'ongoing' && (
                    <button onClick={() => handleMarkAttendance(activity.id, activity.name)}
                      className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-xs font-medium rounded-xl transition-colors flex items-center gap-1.5">
                      Mark Attended
                    </button>
                  )}

                  {isAttended && (
                    <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-medium rounded-xl border border-emerald-200 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> +{CSR_POINTS} Points
                    </span>
                  )}

                  {activity.status === 'completed' && !isAttended && (
                    <span className="px-3 py-1.5 bg-gray-100 text-gray-500 text-xs font-medium rounded-xl">Completed</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <Handshake className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No activities found</p>
          <p className="text-sm text-gray-400">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
