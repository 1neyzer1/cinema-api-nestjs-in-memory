import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsInt,
  Min,
  Validate,
  ValidateNested,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

export class SeatDto {
  @ApiProperty({ example: 2, minimum: 1 })
  @IsInt()
  @Min(1)
  row!: number;

  @ApiProperty({ example: 5, minimum: 1 })
  @IsInt()
  @Min(1)
  seat!: number;
}

@ValidatorConstraint({ name: 'uniqueSeatCoordinates', async: false })
export class UniqueSeatCoordinatesConstraint implements ValidatorConstraintInterface {
  validate(value: unknown): boolean {
    if (!Array.isArray(value)) {
      return true;
    }

    const coordinates = value
      .filter(
        (seat): seat is SeatDto =>
          typeof seat === 'object' &&
          seat !== null &&
          'row' in seat &&
          'seat' in seat,
      )
      .map((seat) => `${seat.row}:${seat.seat}`);

    return new Set(coordinates).size === coordinates.length;
  }

  defaultMessage(): string {
    return 'Each seat may appear only once in the seats array.';
  }
}

export class CreateBookingDto {
  @ApiProperty({
    type: [SeatDto],
    example: [
      { row: 2, seat: 5 },
      { row: 2, seat: 6 },
    ],
  })
  @IsArray()
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => SeatDto)
  @Validate(UniqueSeatCoordinatesConstraint)
  seats!: SeatDto[];
}
