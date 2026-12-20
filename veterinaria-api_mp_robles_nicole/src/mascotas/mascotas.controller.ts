// src/mascotas/mascotas.controller.ts
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { MascotasService } from './mascotas.service';
import { CreateMascotaDto } from './dto/create-mascota.dto';
import { UpdateMascotaDto } from './dto/update-mascota.dto';
import { FiltroMascotasDto } from './dto/filtro-mascotas.dto';

@Controller('mascotas')
export class MascotasController {
  constructor(private readonly mascotasService: MascotasService) {}

  // POST /mascotas
  @Post()
  create(@Body() dto: CreateMascotaDto) {
    return this.mascotasService.create(dto);
  }

  // GET /mascotas?especie=Perro&anioMin=2019&vacunada=true&ordenarPor=costoConsulta&orden=DESC
  @Get()
  findAll(@Query() filtro: FiltroMascotasDto) {
    return this.mascotasService.findAll(filtro);
  }

  // GET /mascotas/resumen   ← ESTÁTICA: va antes que /:id
  @Get('resumen')
  resumen() {
    return this.mascotasService.resumen();
  }

  // GET /mascotas/codigo/PAT-1234   ← también estática en su primer segmento
  @Get('codigo/:codigo')
  findByCodigo(@Param('codigo') codigo: string) {
    return this.mascotasService.findByCodigo(codigo);
  }

  // GET /mascotas/:id
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.mascotasService.findOne(id);
  }

  // PATCH /mascotas/:id — modifica solo los campos enviados
  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateMascotaDto) {
    return this.mascotasService.update(id, dto);
  }

  // PUT /mascotas/:id — reemplaza la mascota completa
  @Put(':id')
  replace(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CreateMascotaDto, // exige TODOS los campos, igual que al crear
  ) {
    return this.mascotasService.replace(id, dto);
  }

  // DELETE /mascotas/:id
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT) // 204
  remove(@Param('id', ParseUUIDPipe) id: string) {
    this.mascotasService.remove(id);
  }
}
