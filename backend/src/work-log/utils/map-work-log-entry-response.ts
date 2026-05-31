import { NotFoundException } from '@nestjs/common';

import type { WorkLogEntryModel } from '../work-log-entry.model';
import type { WorkLogEntryResponse } from '../types/work-log-entry-response.type';

export function mapWorkLogEntryResponse(
  workLogEntry: WorkLogEntryModel,
): WorkLogEntryResponse {
  if (!workLogEntry.workType) {
    throw new NotFoundException('No workType provided');
  }

  return {
    id: workLogEntry.id,
    workDate: workLogEntry.workDate,
    volumeAmount: workLogEntry.volumeAmount,
    volumeUnit: workLogEntry.volumeUnit,
    performerName: workLogEntry.performerName,
    workType: {
      id: workLogEntry.workType.id,
      name: workLogEntry.workType.name,
    },
  };
}

