import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';

import { WorkTypeModel } from './work-type.model';
import { WorkTypesController } from './work-types.controller';
import { WorkTypesService } from './work-types.service';

@Module({
  imports: [SequelizeModule.forFeature([WorkTypeModel])],
  controllers: [WorkTypesController],
  providers: [WorkTypesService],
  exports: [WorkTypesService, SequelizeModule],
})
export class WorkTypesModule {}

