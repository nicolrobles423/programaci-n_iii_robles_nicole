import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Bienvenidos a la Veterinaria Patitas Felices';
  }

  getHealth(): any {
    return {
      servicio: 'veterinaria-api',
      veterinaria: 'Patitas Felices',
      equipo: [
        'Dra. Nicole - medicina general',
        'Dr. Romeo - cirugía',
        'Belki - peluquería',
      ],
      version: '0.0.1',
    };
  }

  getRegistroMascotas(): any {
    return {
      nombre: 'Max',
      especie: 'Perro',
      dueno: 'Nicole Robles',
    };
  }

  getMascota(id: string): any {
    return {
      id: id,
      nombre: 'Michi',
      especie: 'Gato',
      veterinario: 'Dra. Nicole',
    };
  }

  getCitas(estado: string, pagado: string): any {
    return {
      estado: estado,
      pagado: pagado,
    };
  }

  crearPerfil(data: any): any {
    return {
      mensaje: 'Mascota registrada',
      nombre: data.nombre,
      especie: data.especie,
      edad: data.edad,
    };
  }

  modificarEdadPerfil(data: any, id: string): any {
    return {
      mensaje: 'Mascota modificada',
      id: id,
      nombre: 'Luna',
      especie: 'Gato',
      edad: data.edad,
    };
  }

  borrarPerfil(id: string): any {
    return {
      mensaje: 'Mascota eliminada satisfactoriamente',
      id: id,
      nombre: 'Rocky',
      especie: 'Perro',
      edad: 6,
    };
  }
}
