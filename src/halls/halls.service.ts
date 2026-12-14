import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { ShowingsStoreService } from '../showings/showings-store.service.js';
import { CreateHallDto } from './dto/create-hall.dto.js';
import type { Hall, HallWithSeats, Seat } from './hall.model.js';

@Injectable()
export class HallsService {
  private readonly halls: Hall[] = [];

  constructor(private readonly showingsStore: ShowingsStoreService) {}

  create(input: CreateHallDto): Hall {
    const normalizedName = input.name.trim().toLowerCase();
    if (this.halls.some((hall) => hall.name.toLowerCase() === normalizedName)) {
      throw new ConflictException(
        `Hall with name "${input.name}" already exists.`,
      );
    }

    const hall: Hall = {
      id: randomUUID(),
      name: input.name,
      rows: input.rows,
      seatsPerRow: input.seatsPerRow,
    };
    this.halls.push(hall);
    return hall;
  }

  findAll(): Hall[] {
    return [...this.halls];
  }

  findById(id: string): Hall | undefined {
    return this.halls.find((hall) => hall.id === id);
  }

  findByIdOrThrow(id: string): Hall {
    const hall = this.findById(id);
    if (!hall) {
      throw new NotFoundException(`Hall with id "${id}" was not found.`);
    }
    return hall;
  }

  findWithSeats(id: string): HallWithSeats {
    const hall = this.findByIdOrThrow(id);
    return { ...hall, seats: this.createSeatList(hall) };
  }

  createSeatList(hall: Hall): Seat[] {
    const seats: Seat[] = [];
    for (let row = 1; row <= hall.rows; row += 1) {
      for (let seat = 1; seat <= hall.seatsPerRow; seat += 1) {
        seats.push({ row, seat });
      }
    }
    return seats;
  }

  remove(id: string): void {
    const hall = this.findByIdOrThrow(id);
    if (this.showingsStore.hasShowingsForHall(id)) {
      throw new ConflictException(
        `Hall "${hall.name}" cannot be deleted because one or more showings reference it.`,
      );
    }
    this.halls.splice(this.halls.indexOf(hall), 1);
  }
}
