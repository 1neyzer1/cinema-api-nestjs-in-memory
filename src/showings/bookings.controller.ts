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
import { BookingsService } from './bookings.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

@ApiTags('Bookings')
@Controller()
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get('bookings')
  @ApiOkResponse({ description: 'All bookings.' })
  findAll() {
    return this.bookingsService.findAll();
  }

  @Post('showings/:id/bookings')
  @ApiCreatedResponse({
    description: 'Seats booked and total price calculated.',
  })
  @ApiBadRequestResponse({
    description: 'The seat list or seat coordinates are invalid.',
  })
  @ApiConflictResponse({
    description: 'At least one requested seat is already booked.',
  })
  @ApiNotFoundResponse({ description: 'Showing not found.' })
  create(@Param('id') showingId: string, @Body() input: CreateBookingDto) {
    return this.bookingsService.create(showingId, input);
  }

  @Get('showings/:id/bookings')
  @ApiOkResponse({ description: 'Bookings for the requested showing.' })
  @ApiNotFoundResponse({ description: 'Showing not found.' })
  findForShowing(@Param('id') showingId: string) {
    return this.bookingsService.findForShowing(showingId);
  }

  @Delete('bookings/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse({
    description: 'Booking cancelled and its seats released.',
  })
  @ApiNotFoundResponse({ description: 'Booking not found.' })
  remove(@Param('id') id: string): void {
    this.bookingsService.remove(id);
  }
}
