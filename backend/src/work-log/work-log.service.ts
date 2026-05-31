import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';

import { WorkTypeModel } from '../work-types/work-type.model';
import { CreateWorkLogEntryDto } from './dto/create-work-log-entry.dto';
import { GetWorkLogEntriesQueryDto } from './dto/get-work-log-entries-query.dto';
import { UpdateWorkLogEntryDto } from './dto/update-work-log-entry.dto';
import { WorkLogEntryModel } from './work-log-entry.model';
import type { WorkLogEntriesListResponse } from './types/work-log-entries-list-response.type';
import type { WorkLogEntryResponse } from './types/work-log-entry-response.type';
import { buildWorkLogEntryFilters } from './utils/build-work-log-entry-filters';
import { buildWorkLogEntryOrder } from './utils/build-work-log-entry-order';
import { buildWorkLogEntriesMeta } from './utils/build-work-log-entries-meta';
import { mapWorkLogEntryResponse } from './utils/map-work-log-entry-response';

@Injectable()
export class WorkLogService {
  constructor(
    @InjectModel(WorkLogEntryModel)
    private readonly workLogEntryModel: typeof WorkLogEntryModel,
    @InjectModel(WorkTypeModel)
    private readonly workTypeModel: typeof WorkTypeModel,
  ) {}

  async findAll(
    query: GetWorkLogEntriesQueryDto,
  ): Promise<WorkLogEntriesListResponse> {
    const offset = (query.page - 1) * query.pageSize;
    const { count, rows } = await this.workLogEntryModel.findAndCountAll({
      where: buildWorkLogEntryFilters(query),
      distinct: true,
      include: [
        {
          model: WorkTypeModel,
          as: 'workType',
          attributes: ['id', 'name'],
        },
      ],
      order: buildWorkLogEntryOrder(query),
      limit: query.pageSize,
      offset,
    });

    return {
      items: rows.map(mapWorkLogEntryResponse),
      meta: buildWorkLogEntriesMeta({
        page: query.page,
        pageSize: query.pageSize,
        total: count,
      }),
    };
  }

  async create(
    createWorkLogEntryDto: CreateWorkLogEntryDto,
  ): Promise<WorkLogEntryResponse> {
    await this.findWorkTypeByIdOrThrow(createWorkLogEntryDto.workTypeId);

    const createdEntry = await this.workLogEntryModel.create({
      performerName: createWorkLogEntryDto.performerName.trim(),
      volumeAmount: createWorkLogEntryDto.volumeAmount,
      volumeUnit: createWorkLogEntryDto.volumeUnit.trim(),
      workDate: createWorkLogEntryDto.workDate,
      workTypeId: createWorkLogEntryDto.workTypeId,
    });

    const entry = await this.findEntryByIdOrThrow(createdEntry.id);

    return mapWorkLogEntryResponse(entry);
  }

  async update(
    id: number,
    updateWorkLogEntryDto: UpdateWorkLogEntryDto,
  ): Promise<WorkLogEntryResponse> {
    const entry = await this.findEntryByIdOrThrow(id, false);

    if (updateWorkLogEntryDto.workTypeId !== undefined) {
      await this.findWorkTypeByIdOrThrow(updateWorkLogEntryDto.workTypeId);
    }

    entry.set(updateWorkLogEntryDto);

    await entry.save();

    const updatedEntry = await this.findEntryByIdOrThrow(id);

    return mapWorkLogEntryResponse(updatedEntry);
  }

  async remove(id: number): Promise<void> {
    const entry = await this.findEntryByIdOrThrow(id, false);

    await entry.destroy();
  }

  private async findEntryByIdOrThrow(
    id: number,
    includeWorkType = true,
  ): Promise<WorkLogEntryModel> {
    const entry = await this.workLogEntryModel.findByPk(id, {
      include: includeWorkType
        ? [
            {
              model: WorkTypeModel,
              as: 'workType',
              attributes: ['id', 'name'],
            },
          ]
        : undefined,
    });

    if (!entry) {
      throw new NotFoundException('Work log entry not found');
    }

    return entry;
  }

  private async findWorkTypeByIdOrThrow(id: number): Promise<WorkTypeModel> {
    const workType = await this.workTypeModel.findByPk(id);

    if (!workType) {
      throw new NotFoundException('Work type not found');
    }

    return workType;
  }
}
