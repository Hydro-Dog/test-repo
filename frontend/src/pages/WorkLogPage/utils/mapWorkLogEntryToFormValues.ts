import dayjs from 'dayjs';

import type { WorkLogEntryResponse } from '../../../types/workLogs';
import type { WorkLogEntryFormValues } from '../types/workLogPage.types';

export function mapWorkLogEntryToFormValues(entry: WorkLogEntryResponse): WorkLogEntryFormValues {
  return {
    performerName: entry.performerName,
    volumeAmount: entry.volumeAmount,
    volumeUnit: entry.volumeUnit,
    workDate: dayjs(entry.workDate),
    workTypeId: entry.workType.id,
  };
}
