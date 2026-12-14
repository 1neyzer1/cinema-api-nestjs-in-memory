import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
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
import { CreateFilmDto } from './dto/create-film.dto.js';
import { UpdateFilmDto } from './dto/update-film.dto.js';
import { FilmsService } from './films.service.js';

@ApiTags('Films')
@Controller('films')
export class FilmsController {
  constructor(private readonly filmsService: FilmsService) {}

  @Post()
  @ApiCreatedResponse({ description: 'Film created.' })
  @ApiBadRequestResponse({ description: 'The request body is invalid.' })
  create(@Body() input: CreateFilmDto) {
    return this.filmsService.create(input);
  }

  @Get()
  @ApiOkResponse({ description: 'All films.' })
  findAll() {
    return this.filmsService.findAll();
  }

  @Get(':id')
  @ApiOkResponse({ description: 'The requested film.' })
  @ApiNotFoundResponse({ description: 'Film not found.' })
  findOne(@Param('id') id: string) {
    return this.filmsService.findByIdOrThrow(id);
  }

  @Patch(':id')
  @ApiOkResponse({ description: 'Film updated.' })
  @ApiBadRequestResponse({ description: 'The request body is invalid.' })
  @ApiNotFoundResponse({ description: 'Film not found.' })
  update(@Param('id') id: string, @Body() input: UpdateFilmDto) {
    return this.filmsService.update(id, input);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse({ description: 'Film deleted.' })
  @ApiNotFoundResponse({ description: 'Film not found.' })
  @ApiConflictResponse({ description: 'Showings still reference this film.' })
  remove(@Param('id') id: string): void {
    this.filmsService.remove(id);
  }
}
