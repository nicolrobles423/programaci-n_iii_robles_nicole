// src/mascotas/dto/update-mascota.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateMascotaDto } from './create-mascota.dto';

/**
 * PartialType toma CreateMascotaDto y marca TODOS sus campos como opcionales,
 * conservando sus validaciones. Si un campo se envía, se valida igual que al
 * crear; si no se envía, se ignora (semántica de PATCH).
 */
export class UpdateMascotaDto extends PartialType(CreateMascotaDto) {}
