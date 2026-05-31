import { Layout } from 'antd';

import type { AppLayoutProps } from '../../types/layout';

export function AppLayout({ children, sidebar }: AppLayoutProps) {
  return (
    <Layout className="!flex !min-h-screen !flex-col md:!flex-row">
      {sidebar}
      <Layout>
        <Layout.Content className="min-h-screen p-3 md:p-6">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </Layout.Content>
      </Layout>
    </Layout>
  );
}
