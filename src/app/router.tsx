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
import SavedTimetablePicturesScreen from '@/features/schedule/pages/SavedTimetablePicturesScreen';
import AddTimetablePictureScreen from '@/features/schedule/pages/AddTimetablePictureScreen';
import TimetablePicturePreviewScreen from '@/features/schedule/pages/TimetablePicturePreviewScreen';
import FullTimetablePictureScreen from '@/features/schedule/pages/FullTimetablePictureScreen';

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
      { path: 'schedule/pictures', element: <SavedTimetablePicturesScreen /> },
      { path: 'schedule/pictures/add', element: <AddTimetablePictureScreen /> },
      { path: 'schedule/pictures/preview', element: <TimetablePicturePreviewScreen /> },
      { path: 'schedule/pictures/:id', element: <FullTimetablePictureScreen /> },
      { path: 'profile', element: <ProfileScreen /> },
      { path: 'settings', element: <SettingsScreen /> },
      { path: 'theme', element: <ThemeScreen /> },
    ],
  },
]);

export default router;
