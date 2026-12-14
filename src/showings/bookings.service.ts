import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { HallsService } from '../halls/halls.service.js';
import type { Seat } from '../halls/hall.model.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { ShowingsService } from './showings.service.js';

export interface Booking {
  id: string;
  showingId: string;
  seats: Seat[];
  totalPrice: number;
}

export interface SeatAvailability extends Seat {
  isBooked: boolean;
}

@Injectable()
export class BookingsService {
  private readonly bookings: Booking[] = [];

  constructor(
    private readonly showingsService: ShowingsService,
    private readonly hallsService: HallsService,
  ) {}

  findAll(): Booking[] {
    return this.bookings.map((booking) => this.copyBooking(booking));
  }

  findForShowing(showingId: string): Booking[] {
    this.showingsService.findEntityOrThrow(showingId);
    return this.bookings
      .filter((booking) => booking.showingId === showingId)
      .map((booking) => this.copyBooking(booking));
  }

  findSeatAvailability(showingId: string): SeatAvailability[] {
    const showing = this.showingsService.findEntityOrThrow(showingId);
    const hall = this.hallsService.findByIdOrThrow(showing.hallId);
    const occupiedSeats = new Set(
      this.bookings
        .filter((booking) => booking.showingId === showingId)
        .flatMap((booking) => booking.seats.map((seat) => this.seatKey(seat))),
    );

    return this.hallsService.createSeatList(hall).map((seat) => ({
      ...seat,
      isBooked: occupiedSeats.has(this.seatKey(seat)),
    }));
  }

  create(showingId: string, input: CreateBookingDto): Booking {
    const showing = this.showingsService.findEntityOrThrow(showingId);
    const hall = this.hallsService.findByIdOrThrow(showing.hallId);

    for (const seat of input.seats) {
      if (seat.row > hall.rows || seat.seat > hall.seatsPerRow) {
        throw new BadRequestException(
          `Seat row ${seat.row}, seat ${seat.seat} does not exist in hall "${hall.name}".`,
        );
      }
    }

    const occupiedSeats = new Set(
      this.bookings
        .filter((booking) => booking.showingId === showingId)
        .flatMap((booking) => booking.seats.map((seat) => this.seatKey(seat))),
    );
    const alreadyBooked = input.seats.find((seat) =>
      occupiedSeats.has(this.seatKey(seat)),
    );
    if (alreadyBooked) {
      throw new ConflictException(
        `Seat row ${alreadyBooked.row}, seat ${alreadyBooked.seat} is already booked for this showing.`,
      );
    }

    const booking: Booking = {
      id: randomUUID(),
      showingId,
      seats: input.seats.map(({ row, seat }) => ({ row, seat })),
      totalPrice: showing.price * input.seats.length,
    };
    this.bookings.push(booking);
    return this.copyBooking(booking);
  }

  remove(id: string): void {
    const index = this.bookings.findIndex((booking) => booking.id === id);
    if (index === -1) {
      throw new NotFoundException(`Booking with id "${id}" was not found.`);
    }
    this.bookings.splice(index, 1);
  }

  private seatKey(seat: Seat): string {
    return `${seat.row}:${seat.seat}`;
  }

  private copyBooking(booking: Booking): Booking {
    return {
      ...booking,
      seats: booking.seats.map((seat) => ({ ...seat })),
    };
  }
}
