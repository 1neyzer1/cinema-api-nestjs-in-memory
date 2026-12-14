import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { FilmsService } from '../films/films.service.js';
import { HallsService } from '../halls/halls.service.js';
import { CreateShowingDto } from './dto/create-showing.dto.js';
import { ShowingsQueryDto } from './dto/showings-query.dto.js';
import { ShowingsStoreService } from './showings-store.service.js';
import type { Showing, ShowingDetails } from './showing.model.js';

@Injectable()
export class ShowingsService {
  constructor(
    private readonly filmsService: FilmsService,
    private readonly hallsService: HallsService,
    private readonly showingsStore: ShowingsStoreService,
  ) {}

  create(input: CreateShowingDto): Showing {
    const film = this.filmsService.findById(input.filmId);
    if (!film) {
      throw new BadRequestException(
        `filmId references a film that does not exist: "${input.filmId}".`,
      );
    }

    const hall = this.hallsService.findById(input.hallId);
    if (!hall) {
      throw new BadRequestException(
        `hallId references a hall that does not exist: "${input.hallId}".`,
      );
    }

    const startsAtTimestamp = Date.parse(input.startsAt);
    if (!Number.isFinite(startsAtTimestamp)) {
      throw new BadRequestException(
        'startsAt must be a valid ISO 8601 date and time.',
      );
    }
    if (startsAtTimestamp <= Date.now()) {
      throw new BadRequestException('startsAt must be in the future.');
    }

    const showing: Showing = {
      id: randomUUID(),
      filmId: input.filmId,
      hallId: input.hallId,
      startsAt: input.startsAt,
      price: input.price,
    };
    this.showingsStore.save(showing);
    return showing;
  }

  findAll(query: ShowingsQueryDto): ShowingDetails[] {
    return this.showingsStore
      .findAll()
      .filter((showing) => !query.filmId || showing.filmId === query.filmId)
      .filter(
        (showing) =>
          !query.date || showing.startsAt.slice(0, 10) === query.date,
      )
      .sort(
        (first, second) =>
          Date.parse(first.startsAt) - Date.parse(second.startsAt) ||
          first.id.localeCompare(second.id),
      )
      .map((showing) => this.toDetails(showing));
  }

  findOne(id: string): ShowingDetails {
    return this.toDetails(this.findEntityOrThrow(id));
  }

  findEntityOrThrow(id: string): Showing {
    const showing = this.showingsStore.findById(id);
    if (!showing) {
      throw new NotFoundException(`Showing with id "${id}" was not found.`);
    }
    return showing;
  }

  private toDetails(showing: Showing): ShowingDetails {
    const film = this.filmsService.findByIdOrThrow(showing.filmId);
    const hall = this.hallsService.findByIdOrThrow(showing.hallId);
    return {
      id: showing.id,
      filmTitle: film.title,
      hallName: hall.name,
      startsAt: showing.startsAt,
      price: showing.price,
    };
  }
}
