export type WorkLogSortBy = 'performerName' | 'volumeAmount' | 'workDate' | 'workType';
export type WorkLogSortOrder = 'asc' | 'desc';

export type WorkTypeResponse = {
  id: number;
  name: string;
};

export type WorkLogEntryResponse = {
  id: number;
  performerName: string;
  volumeAmount: number;
  volumeUnit: string;
  workDate: string;
  workType: WorkTypeResponse;
};

export type WorkLogEntriesMeta = {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

export type WorkLogEntriesListResponse = {
  items: WorkLogEntryResponse[];
  meta: WorkLogEntriesMeta;
};

export type FetchWorkLogsParams = {
  dateFrom?: string;
  dateTo?: string;
  page: number;
  pageSize: number;
  search?: string;
  sortBy: WorkLogSortBy;
  sortOrder: WorkLogSortOrder;
  workTypeIds?: string;
};

export type CreateWorkLogPayload = {
  performerName: string;
  volumeAmount: number;
  volumeUnit: string;
  workDate: string;
  workTypeId: number;
};

export type UpdateWorkLogPayload = Partial<CreateWorkLogPayload>;

export type CreateWorkTypePayload = {
  name: string;
};
