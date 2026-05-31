import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { CreateWorkLogEntryDto } from './dto/create-work-log-entry.dto';
import { GetWorkLogEntriesQueryDto } from './dto/get-work-log-entries-query.dto';
import { UpdateWorkLogEntryDto } from './dto/update-work-log-entry.dto';
import { WorkLogService } from './work-log.service';

@Controller('work-log-entries')
export class WorkLogController {
  constructor(private readonly workLogService: WorkLogService) {}

  @Get()
  findAll(@Query() query: GetWorkLogEntriesQueryDto) {
    return this.workLogService.findAll(query);
  }

  @Post()
  create(@Body() createWorkLogEntryDto: CreateWorkLogEntryDto) {
    return this.workLogService.create(createWorkLogEntryDto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateWorkLogEntryDto: UpdateWorkLogEntryDto,
  ) {
    return this.workLogService.update(id, updateWorkLogEntryDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.workLogService.remove(id);
  }
}

