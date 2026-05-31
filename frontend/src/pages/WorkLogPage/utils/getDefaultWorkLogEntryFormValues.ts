import type { WorkLogEntryFormValues } from '../types/workLogPage.types';

export function getDefaultWorkLogEntryFormValues(): WorkLogEntryFormValues {
  return {
    performerName: '',
    volumeAmount: null,
    volumeUnit: '',
    workDate: null,
    workTypeId: null,
  };
}

