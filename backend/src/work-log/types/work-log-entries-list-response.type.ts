import type { WorkLogEntryResponse } from './work-log-entry-response.type';

export type WorkLogEntriesListResponse = {
  items: WorkLogEntryResponse[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
};

