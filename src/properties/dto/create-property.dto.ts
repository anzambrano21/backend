// backend/src/properties/dto/create-property.dto.ts

import { Type } from 'class-transformer';
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  Min,
  IsOptional,
  IsIn,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
  Validate,
} from 'class-validator';

@ValidatorConstraint({ name: 'notSold', async: false })
export class NotSoldConstraint implements ValidatorConstraintInterface {
  validate(value: any, _args?: ValidationArguments): boolean {
    // Si no se envía status, está OK (se aplicará el default en el servicio).
    if (value === null || value === undefined) return true;
    // Rechazamos explícitamente "sold"
    return value !== 'sold';
  }

  defaultMessage(_args?: ValidationArguments): string {
    return 'No se puede crear una propiedad con status = "sold".';
  }
}

export class CreatePropertyDto {
  @IsString()
  @IsNotEmpty({ message: 'city es obligatorio y no puede estar vacío.' })
  city: string;

  @IsString()
  @IsNotEmpty({ message: 'address es obligatorio.' })
  address: string;

  @Type(() => Number)
  @IsNumber({}, { message: 'price debe ser un número.' })
  @Min(0, { message: 'price debe ser mayor o igual a 0.' })
  price: number;

  @IsOptional()
  @IsIn(['available', 'reserved', 'sold'], {
    message: 'El "status" debe ser "available", "reserved" o "sold" para ser aceptado.',
  })
  @Validate(NotSoldConstraint)
  status?: 'available' | 'reserved' | 'sold';
}
