import dayjs from 'dayjs';

export function formatWorkLogDate(value: string) {
  return dayjs(value).format('DD.MM.YYYY');
}

