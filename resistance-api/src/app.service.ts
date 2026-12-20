import { Injectable } from '@nestjs/common';
import { server } from 'typescript';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Nicole Robles';
  }
  getHealth(): any{
    return{
      servicer: 'resistance-api',
      autor: 'Nicole Robles',
      version:'0.0.1'
    };
  }

  getRegistroAlumnos(): any{
    return{
      nombre: 'Nicole',
      apellido: 'Robles',
      carrera:'Muguiwara'
    };
  }

  getUsuario(id:string): any{
    return{
      id:id,
      nombre: 'Nicole con ID',
      apellido: 'Padilla',
      carrera:'Ni se'
    };
  }

  getOredenes(estado: string, pagado:string): any{
    return{
      estado:estado,
      pagado:pagado,
    };
  }

   crearPerfil(data: any): any{
    return{
      mensaje: "Registro Incluido",
      nombre: data.nombre,
      apellido: data.apellido,
      edad: data.edad,
    };
  }

  modificarEdadPerfil(data: any, id: string): any{
    return{
      mensaje: "Registro Modificado",
      id:id,
      nombre: 'Belik',
      apellido: 'Tenorio',
      edad: data.edad,
    };
  }

  borrarPerfil(id: string): any{
    return{
      mensaje: "Registro Eliminando Satisfactoriomente",
      id:id,
      nombre: 'Belik',
      apellido: 'Tenorio',
      edad: 36,
    };
  }
}
