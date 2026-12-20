import { Module } from '@nestjs/common';
import { MascotasController } from './mascotas.controller';
import { MascotasService } from './mascotas.service';

// El controlador y el servicio se registran aquí, y AppModule solo importa
// MascotasModule (así el servicio no se crea dos veces).
@Module({
  controllers: [MascotasController],
  providers: [MascotasService],
})
export class MascotasModule {}
