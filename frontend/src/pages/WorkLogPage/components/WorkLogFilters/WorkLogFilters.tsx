import { Button, Card, DatePicker, Flex, Input, Select, Typography } from 'antd';

import { useI18n } from '../../../../hooks/useI18n';
import type { WorkLogFiltersProps } from '../../types/workLogPage.types';

export function WorkLogFilters({
  onDateRangeChange,
  onReset,
  onSearchChange,
  onWorkTypeIdsChange,
  searchValue,
  value,
  workTypeIds,
  workTypes,
}: WorkLogFiltersProps) {
  const texts = useI18n().workLogPage.filters;

  return (
    <Card>
      <Flex gap={16} vertical>
        <Typography.Title level={4}>
          {texts.title}
        </Typography.Title>
        <Flex className="max-sm:flex-col" gap={16}>
          <Flex className="w-full" gap={8} vertical>
            <Typography.Text strong>{texts.dateRangeLabel}</Typography.Text>
            <DatePicker.RangePicker
              className="!w-full"
              format="DD.MM.YYYY"
              onChange={(nextValue) => onDateRangeChange(nextValue)}
              placeholder={[texts.startPlaceholder, texts.endPlaceholder]}
              value={value}
            />
          </Flex>
          <Flex className="w-full" gap={8} vertical>
            <Typography.Text strong>{texts.searchLabel}</Typography.Text>
            <Input
              allowClear
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={texts.searchPlaceholder}
              value={searchValue}
            />
          </Flex>
          <Flex className="w-full" gap={8} vertical>
            <Typography.Text strong>{texts.workTypesLabel}</Typography.Text>
            <Select
              allowClear
              className="!w-full"
              mode="multiple"
              onChange={(nextValue) => onWorkTypeIdsChange(nextValue)}
              options={workTypes.map((workType) => ({
                label: workType.name,
                value: workType.id,
              }))}
              placeholder={texts.workTypesPlaceholder}
              value={workTypeIds}
            />
          </Flex>
        </Flex>
        <Flex justify="flex-end">
          <Button onClick={onReset}>
            {texts.resetButton}
          </Button>
        </Flex>
      </Flex>
    </Card>
  );
}
