import type { CreateWorkLogPayload } from '../../../types/workLogs';
import type { WorkLogEntryFormValues } from '../types/workLogPage.types';

export function mapWorkLogFormValuesToPayload(values: WorkLogEntryFormValues): CreateWorkLogPayload {
  return {
    performerName: values.performerName,
    volumeAmount: values.volumeAmount ?? 0,
    volumeUnit: values.volumeUnit,
    workDate: values.workDate ? values.workDate.format('YYYY-MM-DD') : '',
    workTypeId: values.workTypeId ?? 0,
  };
}
