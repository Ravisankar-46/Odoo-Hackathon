import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { challenges as initialChallenges, Challenge } from '@/mock/challenges';
import { goals as initialGoals, Goal } from '@/mock/goals';
import { csrActivities as initialCSR, CSRActivity } from '@/mock/csr';
import { policies as initialPolicies, Policy } from '@/mock/policies';
import { rewards as initialRewards, Reward } from '@/mock/rewards';
import { carbonRecords as initialCarbon, CarbonRecord } from '@/mock/carbon';
import { badges as initialBadges, Badge } from '@/mock/badges';
import { notifications as initialNotifications, Notification, Activity, recentActivities as initialActivities } from '@/mock/notifications';

interface AppStateContextType {
  challenges: Challenge[];
  goals: Goal[];
  csrActivities: CSRActivity[];
  policies: Policy[];
  rewards: Reward[];
  carbonRecords: CarbonRecord[];
  badges: Badge[];
  notifications: Notification[];
  activities: Activity[];
  challengeJoins: Record<number, number[]>;
  challengeProgress: Record<number, number>;
  csrRegistrations: Record<number, number[]>;
  csrAttendance: Record<number, number[]>;
  policyAcknowledgements: Record<number, number[]>;
  joinedChallenges: number[];
  registeredCSR: number[];
  acknowledgedPolicies: number[];
  redeemedRewards: number[];
  ownedBadges: string[];
  setOwnedBadges: (badges: string[]) => void;
  // Actions
  joinChallenge: (challengeId: number, employeeId: number) => void;
  leaveChallenge: (challengeId: number, employeeId: number) => void;
  updateProgress: (challengeId: number, progress: number) => void;
  completeChallenge: (challengeId: number) => void;
  createChallenge: (challenge: Omit<Challenge, 'id' | 'participants' | 'completionPercent'>) => void;
  registerCSR: (activityId: number, employeeId: number) => void;
  markAttendance: (activityId: number, employeeId: number) => void;
  acknowledgePolicy: (policyId: number, employeeId: number) => void;
  redeemReward: (rewardId: number, employeeId: number, points: number) => boolean;
  addCarbonRecord: (record: Omit<CarbonRecord, 'id' | 'status'>) => void;
  createGoal: (goal: Omit<Goal, 'id'>) => void;
  updateGoalProgress: (goalId: number, current: number) => void;
  createReward: (reward: Omit<Reward, 'id' | 'redeemed' | 'available'>) => void;
  addNotification: (notif: Omit<Notification, 'id' | 'read'>) => void;
  addActivity: (activity: Omit<Activity, 'id'>) => void;
  markNotifRead: (id: number) => void;
}

const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [challenges, setChallenges] = useState<Challenge[]>(initialChallenges);
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [csrActivities, setCSRActivities] = useState<CSRActivity[]>(initialCSR);
  const [policies, setPolicies] = useState<Policy[]>(initialPolicies);
  const [rewards, setRewards] = useState<Reward[]>(initialRewards);
  const [carbonRecords, setCarbonRecords] = useState<CarbonRecord[]>(initialCarbon);
  const [badges, setBadges] = useState<Badge[]>(initialBadges);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [activities, setActivities] = useState<Activity[]>(initialActivities);

  const [challengeJoins, setChallengeJoins] = useState<Record<number, number[]>>({});
  const [challengeProgress, setChallengeProgress] = useState<Record<number, number>>({});
  const [csrRegistrations, setCSRRegistrations] = useState<Record<number, number[]>>({});
  const [csrAttendance, setCsrAttendance] = useState<Record<number, number[]>>({});
  const [policyAcknowledgements, setPolicyAcknowledgements] = useState<Record<number, number[]>>({});
  const [joinedChallenges, setJoinedChallenges] = useState<number[]>([]);
  const [registeredCSR, setRegisteredCSR] = useState<number[]>([]);
  const [acknowledgedPolicies, setAcknowledgedPolicies] = useState<number[]>([]);
  const [redeemedRewards, setRedeemedRewards] = useState<number[]>([]);
  const [ownedBadges, setOwnedBadgesState] = useState<string[]>(['Green Starter', 'CSR Hero', 'Policy Expert']);
  const setOwnedBadges = useCallback((badges: string[]) => setOwnedBadgesState(badges), []);

  const addNotification = useCallback((notif: Omit<Notification, 'id' | 'read'>) => {
    setNotifications((prev) => [{ ...notif, id: Date.now(), read: false }, ...prev]);
  }, []);

  const addActivity = useCallback((activity: Omit<Activity, 'id'>) => {
    setActivities((prev) => [{ ...activity, id: Date.now() }, ...prev]);
  }, []);

  const joinChallenge = useCallback((challengeId: number, employeeId: number) => {
    setChallengeJoins((prev) => ({ ...prev, [challengeId]: [...(prev[challengeId] || []), employeeId] }));
    setJoinedChallenges((prev) => [...prev, challengeId]);
    setChallenges((prev) => prev.map((c) => c.id === challengeId ? { ...c, participants: c.participants + 1 } : c));
  }, []);

  const leaveChallenge = useCallback((challengeId: number, employeeId: number) => {
    setChallengeJoins((prev) => ({ ...prev, [challengeId]: (prev[challengeId] || []).filter((id) => id !== employeeId) }));
    setJoinedChallenges((prev) => prev.filter((id) => id !== challengeId));
    setChallengeProgress((prev) => { const n = { ...prev }; delete n[challengeId]; return n; });
    setChallenges((prev) => prev.map((c) => c.id === challengeId ? { ...c, participants: Math.max(0, c.participants - 1) } : c));
  }, []);

  const updateProgress = useCallback((challengeId: number, progress: number) => {
    setChallengeProgress((prev) => ({ ...prev, [challengeId]: progress }));
    setChallenges((prev) => prev.map((c) => c.id === challengeId ? { ...c, completionPercent: progress } : c));
  }, []);

  const completeChallenge = useCallback((challengeId: number) => {
    setChallenges((prev) => prev.map((c) => c.id === challengeId ? { ...c, status: 'completed' as const, completionPercent: 100, remainingDays: 0 } : c));
  }, []);

  const createChallenge = useCallback((ch: Omit<Challenge, 'id' | 'participants' | 'completionPercent'>) => {
    setChallenges((prev) => [{ ...ch, id: Date.now(), participants: 0, completionPercent: 0 }, ...prev]);
  }, []);

  const registerCSR = useCallback((activityId: number, employeeId: number) => {
    setCSRRegistrations((prev) => ({ ...prev, [activityId]: [...(prev[activityId] || []), employeeId] }));
    setRegisteredCSR((prev) => [...prev, activityId]);
    setCSRActivities((prev) => prev.map((a) => a.id === activityId ? { ...a, volunteers: a.volunteers + 1 } : a));
  }, []);

  const markAttendance = useCallback((activityId: number, employeeId: number) => {
    setCsrAttendance((prev) => ({ ...prev, [activityId]: [...(prev[activityId] || []), employeeId] }));
  }, []);

  const acknowledgePolicy = useCallback((policyId: number, employeeId: number) => {
    setPolicyAcknowledgements((prev) => ({ ...prev, [policyId]: [...(prev[policyId] || []), employeeId] }));
    setAcknowledgedPolicies((prev) => [...prev, policyId]);
    setPolicies((prev) => prev.map((p) => p.id === policyId ? { ...p, acknowledgedCount: p.acknowledgedCount + 1, acknowledgedPercent: Math.min(100, p.acknowledgedPercent + 1) } : p));
  }, []);

  const redeemReward = useCallback((rewardId: number, employeeId: number, points: number): boolean => {
    const reward = rewards.find((r) => r.id === rewardId);
    if (!reward || reward.stock <= 0) return false;
    setRewards((prev) => prev.map((r) => r.id === rewardId ? { ...r, stock: r.stock - 1, redeemed: (r.redeemed || 0) + 1 } : r));
    setRedeemedRewards((prev) => [...prev, rewardId]);
    return true;
  }, [rewards]);

  const addCarbonRecord = useCallback((record: Omit<CarbonRecord, 'id' | 'status'>) => {
    setCarbonRecords((prev) => [{ ...record, id: Date.now(), status: 'confirmed' as const }, ...prev]);
  }, []);

  const createGoal = useCallback((goal: Omit<Goal, 'id'>) => {
    setGoals((prev) => [{ ...goal, id: Date.now() }, ...prev]);
  }, []);

  const updateGoalProgress = useCallback((goalId: number, current: number) => {
    setGoals((prev) => prev.map((g) => g.id === goalId ? { ...g, current } : g));
  }, []);

  const createReward = useCallback((reward: Omit<Reward, 'id' | 'redeemed' | 'available'>) => {
    setRewards((prev) => [{ ...reward, id: Date.now(), redeemed: 0, available: true }, ...prev]);
  }, []);

  const markNotifRead = useCallback((id: number) => {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  }, []);

  return (
    <AppStateContext.Provider value={{
      challenges, goals, csrActivities, policies, rewards, carbonRecords, badges, notifications, activities,
      challengeJoins, challengeProgress, csrRegistrations, csrAttendance, policyAcknowledgements,
      joinedChallenges, registeredCSR, acknowledgedPolicies, redeemedRewards, ownedBadges, setOwnedBadges,
      joinChallenge, leaveChallenge, updateProgress, completeChallenge, createChallenge,
      registerCSR, markAttendance, acknowledgePolicy, redeemReward, addCarbonRecord,
      createGoal, updateGoalProgress, createReward, addNotification, addActivity, markNotifRead,
    }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
