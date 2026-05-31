import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { z } from 'zod';

import { useI18n } from '../../../hooks/useI18n';

export function useWorkLogEntryFormSchema() {
  const texts = useI18n().workLogPage.form;

  return z.object({
    performerName: z.string().trim().min(1, texts.validation.performerNameRequired),
    volumeAmount: z
      .union([z.number(), z.null()])
      .refine((value) => typeof value === 'number' && value > 0, texts.validation.volumeAmountRequired),
    volumeUnit: z.string().trim().min(1, texts.validation.volumeUnitRequired),
    workDate: z
      .custom<Dayjs | null>((value) => value === null || dayjs.isDayjs(value), {
        message: texts.validation.workDateRequired,
      })
      .refine((value) => value !== null && value.isValid(), texts.validation.workDateRequired),
    workTypeId: z
      .union([z.number().int(), z.null()])
      .refine((value) => typeof value === 'number' && value > 0, texts.validation.workTypeIdRequired),
  });
}
