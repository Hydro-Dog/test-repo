export const DEFAULT_WORK_LOG_PAGE = 1;
export const DEFAULT_WORK_LOG_PAGE_SIZE = 10;
export const MAX_WORK_LOG_PAGE_SIZE = 50;
export const MAX_VOLUME_UNIT_LENGTH = 20;

export enum WorkLogSortOrder {
  Asc = 'asc',
  Desc = 'desc',
}

export enum WorkLogSortBy {
  PerformerName = 'performerName',
  VolumeAmount = 'volumeAmount',
  WorkDate = 'workDate',
  WorkType = 'workType',
}
