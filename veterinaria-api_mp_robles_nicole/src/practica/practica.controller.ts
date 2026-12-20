import {
  Controller,
  Get,
  Param,
  Query,
  Body,
  Post,
  HttpCode,
  ParseIntPipe,
} from '@nestjs/common';
import { PracticaService } from './practica.service';

@Controller('practica')
export class PracticaController {
  constructor(private readonly practicaService: PracticaService) {}

  @Get('saludo/:nombre')
  saludo(@Param('nombre') nombre: string): any {
    return this.practicaService.saludar(nombre);
  }

  @Get('suma')
  suma(
    @Query('costo1') costo1: string,
    @Query('costo2') costo2: string,
  ): any {
    return this.practicaService.sumar(costo1, costo2);
  }

  @Post('calculadora')
  calculadora(
    @Body() body: { numero1: string; numero2: string; operacion: string },
  ): any {
    return this.practicaService.calculadora(body);
  }

  @Get('tabla-dosis/:dosis')
  tablaDosis(
    @Param('dosis') dosis: string,
    @Query('dias') dias?: string,
  ): any {
    return this.practicaService.tablaDosis(dosis, dias ? dias : '10');
  }

  @Post('promedio-peso')
  promedioPeso(@Body() body: { pesos: number[] }): any {
    return this.practicaService.promedioPeso(body.pesos);
  }

  @Get('area-corral/:base/:altura')
  areaCorral(
    @Param('base') base: string,
    @Param('altura') altura: string,
  ): any {
    return this.practicaService.areaCorral(base, altura);
  }

  @Post('control')
  control(
    @Body()
    body: {
      nombre: string;
      especie: string;
      edad: string;
      temperatura1: string;
      temperatura2: string;
      temperatura3: string;
    },
  ): any {
    return this.practicaService.control(body);
  }

  // POST /practica/estadisticas  body: { "pesos": [4.5, 8, 15, 16, 23, 42] }
  @Post('estadisticas')
  @HttpCode(200)
  estadisticas(@Body('pesos') pesos: number[]) {
    return this.practicaService.estadisticas(pesos);
  }

  // GET /practica/calendario/20
  @Get('calendario/:dias')
  calendario(@Param('dias', ParseIntPipe) dias: number) {
    return this.practicaService.calendarioCuidados(dias);
  }

  // POST /practica/palindromo    body: { "texto": "Ana" }
  @Post('palindromo')
  @HttpCode(200)
  palindromo(@Body('texto') texto: string) {
    return this.practicaService.esPalindromo(texto ?? '');
  }
}
