import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';

import type { CreateWorkTypeDto } from './dto/create-work-type.dto';
import { WorkTypeModel } from './work-type.model';
import type { WorkTypeResponse } from './types/work-type-response.type';
import { mapWorkTypeResponse } from './utils/map-work-type-response';
import { normalizeWorkTypeName } from './utils/normalize-work-type-name';

@Injectable()
export class WorkTypesService {
  constructor(
    @InjectModel(WorkTypeModel)
    private readonly workTypeModel: typeof WorkTypeModel,
  ) {}

  async findAll(): Promise<WorkTypeResponse[]> {
    const workTypes = await this.workTypeModel.findAll({
      order: [['name', 'ASC']],
    });

    return workTypes.map(mapWorkTypeResponse);
  }

  async create(createWorkTypeDto: CreateWorkTypeDto): Promise<WorkTypeResponse> {
    const normalizedName = normalizeWorkTypeName(createWorkTypeDto.name);
    const existingWorkType = await this.workTypeModel.findOne({
      where: {
        name: {
          [Op.iLike]: normalizedName,
        },
      },
    });

    if (existingWorkType) {
      return mapWorkTypeResponse(existingWorkType);
    }

    const createdWorkType = await this.workTypeModel.create({
      name: normalizedName,
    });

    return mapWorkTypeResponse(createdWorkType);
  }
}
