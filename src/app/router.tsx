import { createBrowserRouter } from 'react-router-dom';
import RootLayout from './RootLayout';
import DashboardScreen from '@/features/dashboard/pages/DashboardScreen';
import WalletScreen from '@/features/wallet/pages/WalletScreen';
import SavingsScreen from '@/features/savings/pages/SavingsScreen';
import TasksScreen from '@/features/tasks/pages/TasksScreen';
import ScheduleScreen from '@/features/schedule/pages/ScheduleScreen';
import ClassScheduleScreen from '@/features/schedule/pages/ClassScheduleScreen';
import ProfileScreen from '@/features/profile/pages/ProfileScreen';
import SettingsScreen from '@/features/profile/pages/SettingsScreen';
import ThemeScreen from '@/features/theme/pages/ThemeScreen';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <DashboardScreen /> },
      { path: 'wallet', element: <WalletScreen /> },
      { path: 'savings', element: <SavingsScreen /> },
      { path: 'tasks', element: <TasksScreen /> },
      { path: 'schedule', element: <ScheduleScreen /> },
      { path: 'schedule/classes', element: <ClassScheduleScreen /> },
      { path: 'profile', element: <ProfileScreen /> },
      { path: 'settings', element: <SettingsScreen /> },
      { path: 'theme', element: <ThemeScreen /> },
    ],
  },
]);

export default router;
