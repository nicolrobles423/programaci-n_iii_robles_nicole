import { Controller, Get, Param, Query, Body, Post, HttpCode, ParseIntPipe } from '@nestjs/common';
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
    @Query('numero1') numero1: string,
    @Query('numero2') numero2: string,
  ): any {
    console.log(numero1, numero2);
    return this.practicaService.sumar(numero1, numero2);
  }

  @Post('calculadora')
  calculadora(
    @Body() body: { numero1: string; numero2: string; operacion: string },
  ): any {
    return this.practicaService.calculadora(body);
  }

  @Get('tabla/:numero/:hasta')
  tablaMultiplicar(
    @Param('numero') numero: string,
    @Query('hasta') hasta?: string,
  ): any {
    return this.practicaService.tablaMultiplicar(numero, hasta ? hasta : '10');
  }

  @Post('promedio')
  promedio(@Body() body: { numeros: number[] }): any {
    return this.practicaService.promedio(body.numeros);
  }

  @Get('triangulo/:base/:altura')
  areaTriangulo(
    @Param('base') base: string,
    @Param('altura') altura: string,
  ): any {
    return this.practicaService.areaTriangulo(base, altura);
  }

  @Post('estudiante')
  estudiante(
    @Body()
    body: {
      nombre: string;
      apellido: string;
      edad: string;
      nota1: string;
      nota2: string;
      nota3: string;
    },
  ): any {
    return this.practicaService.estudiante(body);
  }

  // POST /practica/estadisticas  body: { "numeros": [4, 8, 15, 16, 23, 42] }
  @Post('estadisticas')
  @HttpCode(200)
  estadisticas(@Body('numeros') numeros: number[]) {
    return this.practicaService.estadisticas(numeros);
  }

  // GET /practica/fizzbuzz/20
  @Get('fizzbuzz/:hasta')
  fizzbuzz(@Param('hasta', ParseIntPipe) hasta: number) {
    return this.practicaService.fizzBuzz(hasta);
  }

  // POST /practica/palindromo    body: { "texto": "Anita lava la tina" }
  @Post('palindromo')
  @HttpCode(200)
  palindromo(@Body('texto') texto: string) {
    return this.practicaService.esPalindromo(texto ?? '');
  }
}
