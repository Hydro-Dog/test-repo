import { Flex } from 'antd';

import { WorkLogEntryDrawer } from './components/WorkLogEntryDrawer/WorkLogEntryDrawer';
import { WorkLogFilters } from './components/WorkLogFilters/WorkLogFilters';
import { WorkLogPageHeader } from './components/WorkLogPageHeader/WorkLogPageHeader';
import { WorkLogTable } from './components/WorkLogTable/WorkLogTable';
import { useWorkLogEntryForm } from './hooks/useWorkLogEntryForm';
import { useWorkLogPageUiState } from './hooks/useWorkLogPageUiState';

export function WorkLogPage() {
  const state = useWorkLogPageUiState();
  const form = useWorkLogEntryForm(state.drawerMode, state.isDrawerOpen, state.selectedEntry);

  return (
    <Flex className="w-full" gap={24} vertical>
      <WorkLogPageHeader onAddEntry={state.openCreateDrawer} />
      <WorkLogFilters
        onDateRangeChange={state.setDateRange}
        onReset={state.resetFilters}
        onSearchChange={state.setSearchValue}
        onWorkTypeIdsChange={state.setWorkTypeIds}
        searchValue={state.searchValue}
        value={state.dateRange}
        workTypeIds={state.workTypeIds}
        workTypes={state.workTypes}
      />
      <WorkLogTable
        entries={state.workLogEntries}
        isLoading={state.isEntriesLoading}
        meta={state.meta}
        onAddEntry={state.openCreateDrawer}
        onDeleteEntry={state.removeEntry}
        onEditEntry={(entry) => state.openEditDrawer(entry.id)}
        onTableChange={state.handleTableChange}
        page={state.page}
        pageSize={state.pageSize}
        sortBy={state.sortBy}
        sortOrder={state.sortOrder}
      />
      <WorkLogEntryDrawer
        drawerMode={state.drawerMode}
        form={form}
        isSavingEntry={state.isSavingEntry}
        isSavingWorkType={state.isSavingWorkType}
        onClose={state.closeDrawer}
        onQuickAddChange={state.setNewWorkTypeName}
        onQuickAddSubmit={async () => {
          const createdWorkType = await state.createNewWorkType();

          if (createdWorkType) {
            form.setValue('workTypeId', createdWorkType.id, {
              shouldDirty: true,
              shouldTouch: true,
              shouldValidate: true,
            });
          }
        }}
        onSubmit={form.handleSubmit(state.saveEntry)}
        open={state.isDrawerOpen}
        quickAddValue={state.newWorkTypeName}
        workTypes={state.workTypes}
      />
    </Flex>
  );
}
