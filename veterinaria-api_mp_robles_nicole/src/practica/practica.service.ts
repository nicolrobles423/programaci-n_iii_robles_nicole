import { Injectable, BadRequestException } from '@nestjs/common';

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
    const baseNumber: number = Number(base);
    const alturaNumber: number = Number(altura);
    const area: number = (baseNumber * alturaNumber) / 2;
    return {
      mensaje: 'Consulta exitosa',
      area: area,
    };
  }

  // Control de temperatura: promedio de 3 tomas (normal entre 37.5 y 39.2 °C)
  control(body: any): any {
    const temperatura1: number = Number(body.temperatura1);
    const temperatura2: number = Number(body.temperatura2);
    const temperatura3: number = Number(body.temperatura3);
    const promedio: number = (temperatura1 + temperatura2 + temperatura3) / 3;
    let estado: string = '';
    if (promedio >= 37.5 && promedio <= 39.2) {
      estado = 'Temperatura normal';
    } else {
      estado = 'Revisar con la Dra. Nicole';
    }
    return {
      nombre: body.nombre,
      especie: body.especie,
      edad: body.edad,
      promedio: Number(promedio.toFixed(2)),
      estado: estado,
    };
  }

  // ── Estadísticas: un arreglo de pesos que llega en el cuerpo ─────────
  estadisticas(pesos: number[]) {
    if (!Array.isArray(pesos) || pesos.length === 0) {
      throw new BadRequestException(
        'Envía un arreglo "pesos" con al menos un valor',
      );
    }
    if (pesos.some((n) => typeof n !== 'number' || Number.isNaN(n))) {
      throw new BadRequestException('Todos los pesos deben ser números');
    }

    const ordenados = [...pesos].sort((x, y) => x - y);
    const suma = pesos.reduce((acc, n) => acc + n, 0);
    const mitad = Math.floor(ordenados.length / 2);

    return {
      cantidad: pesos.length,
      suma,
      promedio: Number((suma / pesos.length).toFixed(2)),
      minimo: ordenados[0],
      maximo: ordenados[ordenados.length - 1],
      mediana:
        ordenados.length % 2 !== 0
          ? ordenados[mitad]
          : Number(((ordenados[mitad - 1] + ordenados[mitad]) / 2).toFixed(2)),
    };
  }

  // ── Calendario de cuidados (lógica tipo FizzBuzz) ────────────────────
  // cada 3 días baño con Belki, cada 5 días control con el Dr. Romeo
  calendarioCuidados(dias: number): string[] {
    if (dias < 1 || dias > 1000) {
      throw new BadRequestException('Los días deben estar entre 1 y 1000');
    }

    const salida: string[] = [];
    for (let i = 1; i <= dias; i++) {
      if (i % 15 === 0) salida.push('Baño y control');
      else if (i % 3 === 0) salida.push('Baño');
      else if (i % 5 === 0) salida.push('Control');
      else salida.push(String(i));
    }
    return salida;
  }

  // ── Palíndromo: normalización de texto (nombres como "Ana" u "Otto") ──
  esPalindromo(texto: string): {
    original: string;
    normalizado: string;
    esPalindromo: boolean;
  } {
    const normalizado = texto
      .toLowerCase()
      .normalize('NFD') // separa la letra de su tilde
      .replace(/[\u0300-\u036f]/g, '') // elimina las tildes
      .replace(/[^a-z0-9]/g, ''); // elimina espacios y signos

    const invertido = [...normalizado].reverse().join('');

    return {
      original: texto,
      normalizado,
      esPalindromo: normalizado === invertido,
    };
  }
}
