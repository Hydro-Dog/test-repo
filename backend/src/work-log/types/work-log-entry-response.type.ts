import type { WorkTypeResponse } from '../../work-types/types/work-type-response.type';

export type WorkLogEntryResponse = {
  id: number;
  workDate: string;
  volumeAmount: number;
  volumeUnit: string;
  performerName: string;
  workType: WorkTypeResponse;
};

