import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { useEscapeToMenu } from './hooks/useEscapeToMenu';
import { ExitScreen } from './screens/ExitScreen';
import { MainMenuScreen } from './screens/MainMenuScreen';
import { NotFoundScreen } from './screens/NotFoundScreen';
import { PositionInquiryScreen } from './screens/PositionInquiryScreen';
import { TransactionHistoryScreen } from './screens/TransactionHistoryScreen';

function Layout() {
  useEscapeToMenu();

  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />} path="/">
        <Route element={<MainMenuScreen />} index />
        <Route element={<PositionInquiryScreen />} path="positions" />
        <Route element={<TransactionHistoryScreen />} path="history" />
        <Route element={<ExitScreen />} path="exit" />
        <Route element={<Navigate replace to="/" />} path="menu" />
        <Route element={<NotFoundScreen />} path="*" />
      </Route>
    </Routes>
  );
}
