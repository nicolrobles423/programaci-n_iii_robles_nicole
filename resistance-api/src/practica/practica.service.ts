import { Injectable } from '@nestjs/common';

@Injectable()
export class PracticaService {
    saludar(nombre: string):any{
        return{
            mensaje: "Consulta Exitosa",
            saludo: "hola estimado, " +nombre
        }
    }

    sumar(numero1: string, numero2: string): any{
        return{
            mensaje:"Suma Exitosa",
            resultado: Number(numero1)+Number(numero2)
        }
    }

    calculadora(body: any): any {
        let numero1Number: number = Number(body.numero1);
        let numero2Number: number = Number(body.numero2);
        let resultado: number | null=null;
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
            mensaje: "Operación Exitosa",
            resultado: resultado ? resultado : 'Operacion Invalidad'
        }
    }

    tablaMultiplicar(numero: string, hasta: string):
        Array<{ expresion: string; resultado: number }>
    {
        let numeroNumber: number = Number(numero);
        let hastaNumber: number = Number(hasta);
        const filas: Array<{ expresion: string; resultado: number }> = [];
        for (let i = 1; i <= hastaNumber; i++) {
            filas.push({ expresion: `${numeroNumber}x`, 
                resultado: numeroNumber*i})
            
        }

        return filas;

    }

    promedio(numeros: number[]):
    any
    {
        let suma: number = 0;
        for (let i = 0; i < numeros.length; i++) {
            suma += numeros[i];
        }
        return {
            mensaje: "Operación exitosa",
            promedioCalculado: suma / numeros.length
        };
    }

    areaTriangulo(base: string, altura: string): any {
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
