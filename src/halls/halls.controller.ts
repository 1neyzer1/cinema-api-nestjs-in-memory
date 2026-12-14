import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateHallDto } from './dto/create-hall.dto.js';
import { HallsService } from './halls.service.js';

@ApiTags('Halls')
@Controller('halls')
export class HallsController {
  constructor(private readonly hallsService: HallsService) {}

  @Post()
  @ApiCreatedResponse({ description: 'Hall created.' })
  @ApiBadRequestResponse({ description: 'The request body is invalid.' })
  @ApiConflictResponse({ description: 'A hall with that name already exists.' })
  create(@Body() input: CreateHallDto) {
    return this.hallsService.create(input);
  }

  @Get()
  @ApiOkResponse({ description: 'All halls.' })
  findAll() {
    return this.hallsService.findAll();
  }

  @Get(':id')
  @ApiOkResponse({ description: 'The requested hall and its seats.' })
  @ApiNotFoundResponse({ description: 'Hall not found.' })
  findOne(@Param('id') id: string) {
    return this.hallsService.findWithSeats(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse({ description: 'Hall deleted.' })
  @ApiNotFoundResponse({ description: 'Hall not found.' })
  @ApiConflictResponse({ description: 'Showings still reference this hall.' })
  remove(@Param('id') id: string): void {
    this.hallsService.remove(id);
  }
}
