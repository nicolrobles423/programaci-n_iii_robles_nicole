// src/mascotas/dto/filtro-mascotas.dto.ts
import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class FiltroMascotasDto {
  @IsOptional()
  @IsString()
  especie?: string;

  /**
   * Todo lo que llega por la URL es texto: ?anioMin=2020 entrega "2020".
   * @Type(() => Number) lo convierte ANTES de que @IsInt() lo valide.
   */
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1990)
  anioMin?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  anioMax?: number;

  /**
   * "false" es un string no vacío, así que Boolean("false") da true.
   * Hay que compararlo explícitamente.
   */
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  vacunada?: boolean;

  @IsOptional()
  @IsString()
  buscar?: string;

  @IsOptional()
  @IsIn(['codigo', 'especie', 'anioNacimiento', 'costoConsulta'], {
    message:
      'ordenarPor debe ser: codigo, especie, anioNacimiento o costoConsulta',
  })
  ordenarPor?: 'codigo' | 'especie' | 'anioNacimiento' | 'costoConsulta';

  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  orden?: 'ASC' | 'DESC';
}
