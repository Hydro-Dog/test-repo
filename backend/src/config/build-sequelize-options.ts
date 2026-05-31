import { ConfigService } from '@nestjs/config';
import type { SequelizeModuleOptions } from '@nestjs/sequelize';

import { WorkLogEntryModel } from '../work-log/work-log-entry.model';
import { WorkTypeModel } from '../work-types/work-type.model';
import {
  DATABASE_CONNECT_TIMEOUT_MS,
  DATABASE_RETRY_ATTEMPTS,
  DATABASE_RETRY_DELAY_MS,
} from './database.constants';

export function buildSequelizeOptions(
  configService: ConfigService,
): SequelizeModuleOptions {
  return {
    dialect: 'postgres',
    host: configService.getOrThrow<string>('DB_HOST'),
    port: Number(configService.getOrThrow<string>('DB_PORT')),
    database: configService.getOrThrow<string>('DB_NAME'),
    username: configService.getOrThrow<string>('DB_USER'),
    password: configService.getOrThrow<string>('DB_PASSWORD'),
    models: [WorkTypeModel, WorkLogEntryModel],
    synchronize: false,
    retryAttempts: DATABASE_RETRY_ATTEMPTS,
    retryDelay: DATABASE_RETRY_DELAY_MS,
    pool: {
      acquire: DATABASE_CONNECT_TIMEOUT_MS,
    },
  };
}
