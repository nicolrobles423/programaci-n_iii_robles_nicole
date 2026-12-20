import { Injectable } from '@nestjs/common';

@Injectable()
export class PracticaService {
  saludar(nombre: string): any {
    return {
      mensaje: 'Consulta exitosa',
      saludo: 'Hola, bienvenido a Patitas Felices, ' + nombre,
    };
  }

  sumar(costo1: string, costo2: string): any {
    return {
      mensaje: 'Suma de costos exitosa',
      total: Number(costo1) + Number(costo2),
    };
  }

  calculadora(body: any): any {
    const numero1Number: number = Number(body.numero1);
    const numero2Number: number = Number(body.numero2);
    let resultado: number | null = null;
    if (body.operacion == 'suma') {
      resultado = numero1Number + numero2Number;
    } else if (body.operacion == 'resta') {
      resultado = numero1Number - numero2Number;
    } else if (body.operacion == 'multiplicacion') {
      resultado = numero1Number * numero2Number;
    } else if (body.operacion == 'division') {
      if (numero2Number != 0) {
        resultado = numero1Number / numero2Number;
      }
    }

    return {
      mensaje: 'Operación exitosa',
      resultado: resultado !== null ? resultado : 'Operación inválida',
    };
  }

  // Tabla de dosis acumulada: cuántos ml de medicamento se llevan dados cada día
  tablaDosis(
    dosis: string,
    dias: string,
  ): Array<{ expresion: string; resultado: number }> {
    const dosisNumber: number = Number(dosis);
    const diasNumber: number = Number(dias);
    const filas: Array<{ expresion: string; resultado: number }> = [];
    for (let i = 1; i <= diasNumber; i++) {
      filas.push({
        expresion: `${dosisNumber} ml x ${i} días`,
        resultado: dosisNumber * i,
      });
    }

    return filas;
  }

  promedioPeso(pesos: number[]): any {
    let suma: number = 0;
    for (let i = 0; i < pesos.length; i++) {
      suma += pesos[i];
    }
    return {
      mensaje: 'Operación exitosa',
      pesoPromedioKg: suma / pesos.length,
    };
  }

  areaCorral(base: string, altura: string): any {
    const b: number = Number(base);
    const h: number = Number(altura);
    if (isNaN(b) || isNaN(h) || b <= 0 || h <= 0) {
      return { mensaje: 'La base y la altura deben ser números mayores a 0' };
    }
    const area: number = (b * h) / 2;
    return {
      base: b,
      altura: h,
      formula: `(${b} * ${h}) / 2`,
      area: area,
    };
  }
}
