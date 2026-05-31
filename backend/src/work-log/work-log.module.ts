import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';

import { WorkTypeModel } from '../work-types/work-type.model';
import { WorkLogController } from './work-log.controller';
import { WorkLogEntryModel } from './work-log-entry.model';
import { WorkLogService } from './work-log.service';

@Module({
  imports: [SequelizeModule.forFeature([WorkLogEntryModel, WorkTypeModel])],
  controllers: [WorkLogController],
  providers: [WorkLogService],
})
export class WorkLogModule {}
