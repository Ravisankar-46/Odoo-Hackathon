import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from '@/components/layout/app-layout';
import DashboardPage from '@/pages/Dashboard';
import GoalsPage from '@/pages/Goals';
import ChallengesPage from '@/pages/Challenges';
import CSRPage from '@/pages/CSR';
import PoliciesPage from '@/pages/Policies';
import BadgesPage from '@/pages/Badges';
import RewardsPage from '@/pages/Rewards';
import CarbonRecordsPage from '@/pages/CarbonRecords';
import SettingsPage from '@/pages/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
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
      </Routes>
    </BrowserRouter>
  );
}
