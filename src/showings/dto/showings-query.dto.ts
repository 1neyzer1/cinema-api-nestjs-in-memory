import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsISO8601,
  IsString,
  IsUUID,
  Matches,
  ValidateIf,
} from 'class-validator';

export class ShowingsQueryDto {
  @ApiPropertyOptional({
    format: 'uuid',
    example: 'c15d3c7c-7416-4f29-b928-68a50dd35ccd',
  })
  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @IsUUID('4')
  filmId?: string;

  @ApiPropertyOptional({ format: 'date', example: '2030-01-01' })
  @ValidateIf((_object, value) => value !== undefined)
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'date must use the YYYY-MM-DD format.',
  })
  @IsISO8601({ strict: true, strictSeparator: true })
  date?: string;
}
