import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Bienvenidos al blog de la Veterinaria Patitas Felices';
  }
}
