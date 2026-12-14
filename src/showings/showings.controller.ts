import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';
import { BookingsService } from './bookings.service.js';
import { CreateShowingDto } from './dto/create-showing.dto.js';
import { ShowingsQueryDto } from './dto/showings-query.dto.js';
import { ShowingsService } from './showings.service.js';

@ApiTags('Showings')
@Controller('showings')
export class ShowingsController {
  constructor(
    private readonly showingsService: ShowingsService,
    private readonly bookingsService: BookingsService,
  ) {}

  @Post()
  @ApiCreatedResponse({ description: 'Showing created.' })
  @ApiBadRequestResponse({
    description:
      'Invalid body, unknown film or hall, or startsAt is in the past.',
  })
  create(@Body() input: CreateShowingDto) {
    return this.showingsService.create(input);
  }

  @Get()
  @ApiOkResponse({
    description: 'Showings sorted by start time with film and hall names.',
  })
  @ApiBadRequestResponse({
    description: 'The date query parameter is invalid.',
  })
  findAll(@Query() query: ShowingsQueryDto) {
    return this.showingsService.findAll(query);
  }

  @Get(':id/seats')
  @ApiOkResponse({
    description: 'Every seat in the hall and its booking status.',
  })
  @ApiNotFoundResponse({ description: 'Showing not found.' })
  findSeats(@Param('id') id: string) {
    return this.bookingsService.findSeatAvailability(id);
  }

  @Get(':id')
  @ApiOkResponse({
    description: 'The requested showing with film and hall names.',
  })
  @ApiNotFoundResponse({ description: 'Showing not found.' })
  findOne(@Param('id') id: string) {
    return this.showingsService.findOne(id);
  }
}
