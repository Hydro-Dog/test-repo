import { Button, DatePicker, Divider, Drawer, Flex, Input, InputNumber, Select, Typography } from 'antd';
import { Controller } from 'react-hook-form';

import { useI18n } from '../../../../hooks/useI18n';
import { useWorkLogDrawerWidth } from '../../hooks/useWorkLogDrawerWidth';
import type { WorkLogEntryDrawerProps } from '../../types/workLogPage.types';
import { WorkTypeQuickAdd } from '../WorkTypeQuickAdd/WorkTypeQuickAdd';

export function WorkLogEntryDrawer({
  drawerMode,
  form,
  isSavingEntry,
  isSavingWorkType,
  onClose,
  onQuickAddChange,
  onQuickAddSubmit,
  onSubmit,
  open,
  quickAddValue,
  workTypes,
}: WorkLogEntryDrawerProps) {
  const width = useWorkLogDrawerWidth();
  const texts = useI18n().workLogPage;

  return (
    <Drawer
      destroyOnHidden={false}
      footer={
        <Flex justify="flex-end" gap={12}>
          <Button disabled={isSavingEntry || isSavingWorkType} onClick={onClose}>
            {texts.drawer.cancelButton}
          </Button>
          <Button loading={isSavingEntry} onClick={onSubmit} type="primary">
            {drawerMode === 'create' ? texts.drawer.createButton : texts.drawer.updateButton}
          </Button>
        </Flex>
      }
      onClose={onClose}
      open={open}
      title={drawerMode === 'create' ? texts.drawer.createTitle : texts.drawer.editTitle}
      width={width}
    >
      <Flex gap={20} vertical>
        <Flex gap={8} vertical>
          <Typography.Text strong>{texts.form.labels.workDate}</Typography.Text>
          <Controller
            control={form.control}
            name="workDate"
            render={({ field, fieldState }) => (
              <Flex gap={6} vertical>
                <DatePicker
                  className="!w-full"
                  format="DD.MM.YYYY"
                  onChange={field.onChange}
                  placeholder={texts.form.placeholders.workDate}
                  status={fieldState.error ? 'error' : undefined}
                  value={field.value}
                />
                {fieldState.error ? (
                  <Typography.Text type="danger">{fieldState.error.message}</Typography.Text>
                ) : null}
              </Flex>
            )}
          />
        </Flex>
        <Flex gap={8} vertical>
          <Typography.Text strong>{texts.form.labels.workTypeId}</Typography.Text>
          <Controller
            control={form.control}
            name="workTypeId"
            render={({ field, fieldState }) => (
              <Flex gap={6} vertical>
                <Select
                  className="!w-full"
                  onChange={field.onChange}
                  options={workTypes.map((workType) => ({
                    label: workType.name,
                    value: workType.id,
                  }))}
                  placeholder={texts.form.placeholders.workTypeId}
                  status={fieldState.error ? 'error' : undefined}
                  value={field.value ?? undefined}
                />
                {fieldState.error ? (
                  <Typography.Text type="danger">{fieldState.error.message}</Typography.Text>
                ) : null}
              </Flex>
            )}
          />
        </Flex>
        <WorkTypeQuickAdd
          isLoading={isSavingWorkType}
          onChange={onQuickAddChange}
          onSubmit={onQuickAddSubmit}
          value={quickAddValue}
        />
        <Divider className="!my-0" />
        <Flex gap={16} vertical>
          <Flex className="max-sm:flex-col" gap={16}>
            <Flex className="w-full" gap={8} vertical>
              <Typography.Text strong>{texts.form.labels.volumeAmount}</Typography.Text>
              <Controller
                control={form.control}
                name="volumeAmount"
                render={({ field, fieldState }) => (
                  <Flex className="w-full" gap={6} vertical>
                    <InputNumber
                      className="!w-full"
                      min={0}
                      onChange={field.onChange}
                      placeholder={texts.form.placeholders.volumeAmount}
                      status={fieldState.error ? 'error' : undefined}
                      value={field.value ?? undefined}
                    />
                    {fieldState.error ? (
                      <Typography.Text type="danger">{fieldState.error.message}</Typography.Text>
                    ) : null}
                  </Flex>
                )}
              />
            </Flex>
            <Flex className="w-full" gap={8} vertical>
              <Typography.Text strong>{texts.form.labels.volumeUnit}</Typography.Text>
              <Controller
                control={form.control}
                name="volumeUnit"
                render={({ field, fieldState }) => (
                  <Flex className="w-full" gap={6} vertical>
                    <Input
                      {...field}
                      className="!w-full"
                      placeholder={texts.form.placeholders.volumeUnit}
                      status={fieldState.error ? 'error' : undefined}
                    />
                    {fieldState.error ? (
                      <Typography.Text type="danger">{fieldState.error.message}</Typography.Text>
                    ) : null}
                  </Flex>
                )}
              />
            </Flex>
          </Flex>
          <Flex gap={8} vertical>
            <Typography.Text strong>{texts.form.labels.performerName}</Typography.Text>
            <Controller
              control={form.control}
              name="performerName"
              render={({ field, fieldState }) => (
                <Flex gap={6} vertical>
                  <Input
                    {...field}
                    placeholder={texts.form.placeholders.performerName}
                    status={fieldState.error ? 'error' : undefined}
                  />
                  {fieldState.error ? (
                    <Typography.Text type="danger">{fieldState.error.message}</Typography.Text>
                  ) : null}
                </Flex>
              )}
            />
          </Flex>
        </Flex>
      </Flex>
    </Drawer>
  );
}
