import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { ShowingsStoreService } from '../showings/showings-store.service.js';
import { CreateFilmDto } from './dto/create-film.dto.js';
import { UpdateFilmDto } from './dto/update-film.dto.js';
import type { Film } from './film.model.js';

@Injectable()
export class FilmsService {
  private readonly films: Film[] = [];

  constructor(private readonly showingsStore: ShowingsStoreService) {}

  create(input: CreateFilmDto): Film {
    const film: Film = {
      id: randomUUID(),
      title: input.title,
      durationMinutes: input.durationMinutes,
      releaseYear: input.releaseYear,
    };
    this.films.push(film);
    return film;
  }

  findAll(): Film[] {
    return [...this.films];
  }

  findById(id: string): Film | undefined {
    return this.films.find((film) => film.id === id);
  }

  findByIdOrThrow(id: string): Film {
    const film = this.findById(id);
    if (!film) {
      throw new NotFoundException(`Film with id "${id}" was not found.`);
    }
    return film;
  }

  update(id: string, input: UpdateFilmDto): Film {
    const film = this.findByIdOrThrow(id);
    if (input.title !== undefined) {
      film.title = input.title;
    }
    if (input.durationMinutes !== undefined) {
      film.durationMinutes = input.durationMinutes;
    }
    if (input.releaseYear !== undefined) {
      film.releaseYear = input.releaseYear;
    }
    return film;
  }

  remove(id: string): void {
    const film = this.findByIdOrThrow(id);
    if (this.showingsStore.hasShowingsForFilm(id)) {
      throw new ConflictException(
        `Film "${film.title}" cannot be deleted because one or more showings reference it.`,
      );
    }
    this.films.splice(this.films.indexOf(film), 1);
  }
}
