import type { WorkTypeModel } from '../work-type.model';
import type { WorkTypeResponse } from '../types/work-type-response.type';

export function mapWorkTypeResponse(
  workType: WorkTypeModel,
): WorkTypeResponse {
  return {
    id: workType.id,
    name: workType.name,
  };
}

