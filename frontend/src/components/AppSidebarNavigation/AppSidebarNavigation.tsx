import { MoonOutlined, SunOutlined } from '@ant-design/icons';
import { Flex, Grid, Layout, Menu, Switch, theme, Typography } from 'antd';

import type { AppSidebarNavigationProps } from '../../types/layout';

export function AppSidebarNavigation({
  appTitle,
  items,
  onSelect,
  onToggleTheme,
  selectedKey,
  themeMode,
}: AppSidebarNavigationProps) {
  const screens = Grid.useBreakpoint();
  const { token } = theme.useToken();
  const menuItems = items.map((item) => ({
    icon: item.icon,
    key: item.key,
    label: item.label,
  }));
  const isDarkTheme = themeMode === 'dark';

  if (!screens.md) {
    return (
      <aside className="w-full">
        <Flex className="px-3 py-4" gap={16} vertical>
          <Typography.Title className="py-4" level={4}>
            {appTitle}
          </Typography.Title>

          <Menu
            className="!border-none"
            items={menuItems}
            mode="inline"
            onClick={({ key }) => onSelect(String(key))}
            selectedKeys={[selectedKey]}
          />
          <Flex align="center" className="mt-auto" justify="flex-end">
            <Switch
              checked={isDarkTheme}
              checkedChildren={<MoonOutlined />}
              onChange={onToggleTheme}
              unCheckedChildren={<SunOutlined />}
            />
          </Flex>
        </Flex>
      </aside>
    );
  }

  return (
    <Layout.Sider
      className="!sticky !top-0 !h-screen"
      collapsedWidth={88}
      style={{
        borderInlineEnd: `1px solid ${token.colorBorderSecondary}`,
      }}
      theme={isDarkTheme ? 'dark' : 'light'}
      width={264}
    >
      <Flex className="h-full p-4" gap={16} vertical>
        <Flex className="p-4" gap={2} vertical>
          <Typography.Title className="px-3 py-4" level={4}>
            {appTitle}
          </Typography.Title>
        </Flex>
        <Menu
          className="!border-none"
          items={menuItems}
          mode="inline"
          onClick={({ key }) => onSelect(String(key))}
          selectedKeys={[selectedKey]}
        />
        <Flex align="center" className="absolute bottom-2 right-2" justify="flex-end">
          <Switch
            checked={isDarkTheme}
            checkedChildren={<MoonOutlined />}
            onChange={onToggleTheme}
            unCheckedChildren={<SunOutlined />}
          />
        </Flex>
      </Flex>
    </Layout.Sider>
  );
}
