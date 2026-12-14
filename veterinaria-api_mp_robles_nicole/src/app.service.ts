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
}
