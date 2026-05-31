import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import type { WorkLogEntryResponse } from '../../../types/workLogs';
import type { DrawerMode, WorkLogEntryFormValues } from '../types/workLogPage.types';
import { getDefaultWorkLogEntryFormValues } from '../utils/getDefaultWorkLogEntryFormValues';
import { mapWorkLogEntryToFormValues } from '../utils/mapWorkLogEntryToFormValues';
import { useWorkLogEntryFormSchema } from './useWorkLogEntryFormSchema';

export function useWorkLogEntryForm(
  drawerMode: DrawerMode,
  isDrawerOpen: boolean,
  selectedEntry: WorkLogEntryResponse | null,
) {
  const schema = useWorkLogEntryFormSchema();
  const form = useForm<WorkLogEntryFormValues>({
    defaultValues: getDefaultWorkLogEntryFormValues(),
    mode: 'onBlur',
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (!isDrawerOpen) {
      form.reset(getDefaultWorkLogEntryFormValues());
      return;
    }

    if (drawerMode === 'edit' && selectedEntry) {
      form.reset(mapWorkLogEntryToFormValues(selectedEntry));
      return;
    }

    form.reset(getDefaultWorkLogEntryFormValues());
  }, [drawerMode, form, isDrawerOpen, selectedEntry]);

  return form;
}
