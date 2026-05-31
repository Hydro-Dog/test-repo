import { FileTextOutlined } from '@ant-design/icons';
import { App as AntdApp, ConfigProvider, theme } from 'antd';
import ruRu from 'antd/locale/ru_RU';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';

import { AppLayout } from './components/AppLayout/AppLayout';
import { AppSidebarNavigation } from './components/AppSidebarNavigation/AppSidebarNavigation';
import { ROUTES } from './constants/routes';
import { useI18n } from './hooks/useI18n';
import { useThemeMode } from './hooks/useThemeMode';
import { WorkLogPage } from './pages/WorkLogPage/WorkLogPage';

export default function App() {
  const i18n = useI18n();
  const location = useLocation();
  const navigate = useNavigate();
  const { themeMode, toggleThemeMode } = useThemeMode();

  return (
    <ConfigProvider
      locale={ruRu}
      theme={{
        algorithm: themeMode === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm,
      }}
    >
      <AntdApp>
        <AppLayout
          sidebar={
            <AppSidebarNavigation
              appTitle={i18n.layout.appTitle}
              items={[
                {
                  key: ROUTES.workLog,
                  label: i18n.navigation.workLog,
                  icon: <FileTextOutlined />,
                },
              ]}
              onSelect={navigate}
              onToggleTheme={toggleThemeMode}
              selectedKey={location.pathname === ROUTES.root ? ROUTES.workLog : location.pathname}
              themeMode={themeMode}
            />
          }
        >
          <Routes>
            <Route element={<Navigate replace to={ROUTES.workLog} />} path={ROUTES.root} />
            <Route element={<WorkLogPage />} path={ROUTES.workLog} />
          </Routes>
        </AppLayout>
      </AntdApp>
    </ConfigProvider>
  );
}
