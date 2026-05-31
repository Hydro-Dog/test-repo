import { Button, Card, Flex, Input, Typography } from 'antd';

import { useI18n } from '../../../../hooks/useI18n';
import type { WorkTypeQuickAddProps } from '../../types/workLogPage.types';

export function WorkTypeQuickAdd({ isLoading, onChange, onSubmit, value }: WorkTypeQuickAddProps) {
  const texts = useI18n().workLogPage.workTypes;

  return (
    <Card>
      <Flex gap={12} vertical>
        <Flex gap={8} vertical>
          <Typography.Text strong>{texts.inputLabel}</Typography.Text>
          <Flex className="max-sm:flex-col" gap={8}>
            <Input onChange={(event) => onChange(event.target.value)} placeholder={texts.inputPlaceholder} value={value} />
            <Button disabled={!value.trim() || isLoading} loading={isLoading} onClick={onSubmit} type="default">
              {texts.addButton}
            </Button>
          </Flex>
        </Flex>
      </Flex>
    </Card>
  );
}
