import { Button, Card, Flex, Typography } from 'antd';

import { useI18n } from '../../../../hooks/useI18n';
import type { WorkLogPageHeaderProps } from '../../types/workLogPage.types';

export function WorkLogPageHeader({ onAddEntry }: WorkLogPageHeaderProps) {
  const texts = useI18n().workLogPage.header;

  return (
    <Card>
      <Flex align="start" className="max-sm:flex-col" gap={16} justify="space-between">
        <Flex gap={6} vertical>
          <Typography.Title className="!m-0" level={2}>
            {texts.title}
          </Typography.Title>
        </Flex>
        <Button onClick={onAddEntry} size="large" type="primary">
          {texts.addButton}
        </Button>
      </Flex>
    </Card>
  );
}
