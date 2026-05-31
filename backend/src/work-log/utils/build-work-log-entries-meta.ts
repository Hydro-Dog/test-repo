type BuildWorkLogEntriesMetaParams = {
  page: number;
  pageSize: number;
  total: number;
};

export function buildWorkLogEntriesMeta({
  page,
  pageSize,
  total,
}: BuildWorkLogEntriesMetaParams) {
  return {
    page,
    pageSize,
    total,
    totalPages: Math.ceil(total / pageSize),
  };
}

