import { Button, Empty, Flex, Typography } from 'antd';

import { useI18n } from '../../../../hooks/useI18n';
import type { WorkLogEmptyStateProps } from '../../types/workLogPage.types';

export function WorkLogEmptyState({ onAddEntry }: WorkLogEmptyStateProps) {
  const texts = useI18n().workLogPage.empty;

  return (
    <Flex align="center" className="py-8" gap={12} justify="center" vertical>
      <Empty description={null} />
      <Typography.Title level={4}>
        {texts.title}
      </Typography.Title>
      <Typography.Paragraph type="secondary">
        {texts.description}
      </Typography.Paragraph>
      <Button onClick={onAddEntry} size="large" type="primary">
        {texts.addButton}
      </Button>
    </Flex>
  );
}
