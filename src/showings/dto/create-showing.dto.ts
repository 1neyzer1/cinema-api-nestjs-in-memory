import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsISO8601,
  IsString,
  IsUUID,
  Matches,
  Min,
} from 'class-validator';

export class CreateShowingDto {
  @ApiProperty({
    format: 'uuid',
    example: 'c15d3c7c-7416-4f29-b928-68a50dd35ccd',
  })
  @IsString()
  @IsUUID('4')
  filmId!: string;

  @ApiProperty({
    format: 'uuid',
    example: 'aec6d737-23d2-4a4b-818f-ec152d42d184',
  })
  @IsString()
  @IsUUID('4')
  hallId!: string;

  @ApiProperty({
    format: 'date-time',
    example: '2030-01-01T12:00:00.000Z',
  })
  @IsISO8601({ strict: true, strictSeparator: true })
  @Matches(/T/, {
    message: 'startsAt must include an ISO 8601 time component.',
  })
  startsAt!: string;

  @ApiProperty({ example: 12500, minimum: 1, description: 'Price in kopecks.' })
  @IsInt()
  @Min(1)
  price!: number;
}
