import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';

import { buildSequelizeOptions } from './config/build-sequelize-options';
import { WorkLogModule } from './work-log/work-log.module';
import { WorkTypesModule } from './work-types/work-types.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    SequelizeModule.forRootAsync({
      inject: [ConfigService],
      useFactory: buildSequelizeOptions,
    }),
    WorkTypesModule,
    WorkLogModule,
  ],
})
export class AppModule {}
