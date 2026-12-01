import { Controller, Delete, Get, HttpCode, HttpStatus,Param, Post, Body, ParseIntPipe, Patch } from '@nestjs/common';
import { CatchesService } from './catches.service.js';
import type { Catch } from './interfaces/catch.interface.js';
import { type CreateCatchDto, createCatchSchema } from './dto/create-catch.dto.js';
import { type UpdateCatchDto, updateCatchSchema } from './dto/update-catch.dto.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';

@Controller('catches')
export class CatchesController {
  constructor(private readonly catchesService: CatchesService) {}

  @Get()
  async getCatches(): Promise<Catch[]> {
    return this.catchesService.getCatches();
  }

  @Get(':id')
  async getCatch(@Param('id', ParseIntPipe) id: number): Promise<Catch> {
    return this.catchesService.getCatch(id);
  }
  
  @Post()
  async createCatch(@Body(new ZodValidationPipe(createCatchSchema)) createCatchDto: CreateCatchDto): Promise<Catch> {
    return this.catchesService.createCatch(createCatchDto);
  }

  @Patch(':id')
  async updateCatch(@Param('id', ParseIntPipe) id: number, @Body(new ZodValidationPipe(updateCatchSchema)) updateCatchDto: UpdateCatchDto): Promise<Catch> {
    return this.catchesService.updateCatch(id, updateCatchDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCatch(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.catchesService.deleteCatch(id);
  }
}
