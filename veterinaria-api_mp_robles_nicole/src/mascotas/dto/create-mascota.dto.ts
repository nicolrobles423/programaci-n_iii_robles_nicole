// src/mascotas/dto/create-mascota.dto.ts
import {
  IsBoolean,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  Matches,
  Max,
  Min,
} from 'class-validator';

export class CreateMascotaDto {
  /** Código de historia clínica: 3 letras, un guion opcional y 3 o 4 dígitos. Ej: PAT-1234 */
  @IsString()
  @Matches(/^[A-Z]{3}-?\d{3,4}$/i, {
    message:
      'El código debe tener el formato ABC-1234 (3 letras y 3 o 4 dígitos)',
  })
  codigo: string;

  @IsString()
  @Length(2, 40, { message: 'La especie debe tener entre 2 y 40 caracteres' })
  especie: string;

  @IsString()
  @Length(1, 40)
  nombre: string;

  @IsInt({ message: 'El año de nacimiento debe ser un número entero' })
  @Min(1990)
  @Max(2100)
  anioNacimiento: number;

  @IsString()
  @Length(3, 20)
  color: string;

  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'El costo de la consulta admite máximo 2 decimales' },
  )
  @Min(0)
  costoConsulta: number;

  /** Opcional: si no se envía, el servicio lo pone en false. */
  @IsOptional()
  @IsBoolean()
  vacunada?: boolean;
}
