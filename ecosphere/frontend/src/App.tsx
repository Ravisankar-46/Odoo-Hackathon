import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { AppStateProvider } from '@/contexts/AppStateContext';
import { ToastProvider } from '@/contexts/ToastContext';
import { AppLayout } from '@/components/layout/app-layout';
import LoginPage from '@/pages/Login';
import DashboardPage from '@/pages/Dashboard';
import GoalsPage from '@/pages/Goals';
import ChallengesPage from '@/pages/Challenges';
import CSRPage from '@/pages/CSR';
import PoliciesPage from '@/pages/Policies';
import BadgesPage from '@/pages/Badges';
import RewardsPage from '@/pages/Rewards';
import CarbonRecordsPage from '@/pages/CarbonRecords';
import SettingsPage from '@/pages/Settings';
import { ReactNode } from 'react';

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isLoggedIn } = useAuth();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  const { isLoggedIn } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={isLoggedIn ? <Navigate to="/" replace /> : <LoginPage />} />
      <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route index element={<DashboardPage />} />
        <Route path="goals" element={<GoalsPage />} />
        <Route path="challenges" element={<ChallengesPage />} />
        <Route path="csr" element={<CSRPage />} />
        <Route path="policies" element={<PoliciesPage />} />
        <Route path="badges" element={<BadgesPage />} />
        <Route path="rewards" element={<RewardsPage />} />
        <Route path="carbon" element={<CarbonRecordsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <AppStateProvider>
            <AppRoutes />
          </AppStateProvider>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
