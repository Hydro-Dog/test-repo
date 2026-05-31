import type { Dayjs } from 'dayjs';
import type { TableProps } from 'antd';
import type { UseFormReturn } from 'react-hook-form';

import type {
  WorkLogEntriesMeta,
  WorkLogEntryResponse,
  WorkLogSortBy,
  WorkLogSortOrder,
  WorkTypeResponse,
} from '../../../types/workLogs';

export type DrawerMode = 'create' | 'edit';

export type WorkLogDateRange = [Dayjs | null, Dayjs | null] | null;

export type WorkLogQueryState = {
  dateFrom?: string;
  dateTo?: string;
  page: number;
  pageSize: number;
  search?: string;
  sortBy: WorkLogSortBy;
  sortOrder: WorkLogSortOrder;
  workTypeIds: number[];
};

export type WorkLogTableChange = NonNullable<TableProps<WorkLogEntryResponse>['onChange']>;
export type WorkLogTableSortOrder = 'ascend' | 'descend' | null;

export type UpdateWorkLogSearchParamsPayload = {
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  pageSize?: number;
  search?: string;
  sortBy?: WorkLogSortBy;
  sortOrder?: WorkLogSortOrder;
  workTypeIds?: number[];
};

export type WorkLogEntryFormValues = {
  performerName: string;
  volumeAmount: number | null;
  volumeUnit: string;
  workDate: Dayjs | null;
  workTypeId: number | null;
};

export type WorkLogPageHeaderProps = {
  onAddEntry: () => void;
};

export type WorkLogFiltersProps = {
  onDateRangeChange: (value: WorkLogDateRange) => void;
  onReset: () => void;
  onSearchChange: (value: string) => void;
  onWorkTypeIdsChange: (value: number[]) => void;
  searchValue: string;
  value: WorkLogDateRange;
  workTypeIds: number[];
  workTypes: WorkTypeResponse[];
};

export type WorkLogTableProps = {
  entries: WorkLogEntryResponse[];
  isLoading: boolean;
  meta: WorkLogEntriesMeta;
  onAddEntry: () => void;
  onDeleteEntry: (entryId: number) => void;
  onTableChange: WorkLogTableChange;
  onEditEntry: (entry: WorkLogEntryResponse) => void;
  page: number;
  pageSize: number;
  sortBy: WorkLogSortBy;
  sortOrder: WorkLogSortOrder;
};

export type WorkLogEmptyStateProps = {
  onAddEntry: () => void;
};

export type WorkTypeQuickAddProps = {
  isLoading: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
  value: string;
};

export type WorkLogEntryDrawerProps = {
  drawerMode: DrawerMode;
  form: UseFormReturn<WorkLogEntryFormValues>;
  isSavingEntry: boolean;
  isSavingWorkType: boolean;
  onClose: () => void;
  onQuickAddChange: (value: string) => void;
  onQuickAddSubmit: () => void;
  onSubmit: () => void;
  open: boolean;
  quickAddValue: string;
  workTypes: WorkTypeResponse[];
};
