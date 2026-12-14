import { Injectable } from '@nestjs/common';
import type { Showing } from './showing.model.js';

@Injectable()
export class ShowingsStoreService {
  private readonly showings: Showing[] = [];

  save(showing: Showing): void {
    this.showings.push(showing);
  }

  findAll(): Showing[] {
    return [...this.showings];
  }

  findById(id: string): Showing | undefined {
    return this.showings.find((showing) => showing.id === id);
  }

  hasShowingsForFilm(filmId: string): boolean {
    return this.showings.some((showing) => showing.filmId === filmId);
  }

  hasShowingsForHall(hallId: string): boolean {
    return this.showings.some((showing) => showing.hallId === hallId);
  }
}
