import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';

import { CreateWorkTypeDto } from './dto/create-work-type.dto';
import { WorkTypesService } from './work-types.service';

@Controller('work-types')
export class WorkTypesController {
  constructor(private readonly workTypesService: WorkTypesService) {}

  @Get()
  findAll() {
    return this.workTypesService.findAll();
  }

  @Post()
  @HttpCode(HttpStatus.OK)
  create(@Body() createWorkTypeDto: CreateWorkTypeDto) {
    return this.workTypesService.create(createWorkTypeDto);
  }
}
