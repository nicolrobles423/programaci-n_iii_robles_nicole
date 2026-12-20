// src/mascotas/mascotas.service.ts
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CreateMascotaDto } from './dto/create-mascota.dto';
import { UpdateMascotaDto } from './dto/update-mascota.dto';
import { FiltroMascotasDto } from './dto/filtro-mascotas.dto';
import { Mascota } from './mascota.interface';

@Injectable()
export class MascotasService {
  /**
   * Nuestra "base de datos" de pacientes. Al ser el servicio un singleton,
   * este arreglo sobrevive entre peticiones y se pierde al reiniciar el servidor.
   */
  private mascotas: Mascota[] = [
    {
      id: randomUUID(),
      codigo: 'PAT-1234',
      especie: 'Perro',
      nombre: 'Max',
      anioNacimiento: 2020,
      color: 'Dorado',
      costoConsulta: 25,
      vacunada: true,
      creadoEn: new Date().toISOString(),
    },
    {
      id: randomUUID(),
      codigo: 'PAT-5678',
      especie: 'Gato',
      nombre: 'Michi',
      anioNacimiento: 2018,
      color: 'Negro',
      costoConsulta: 20,
      vacunada: true,
      creadoEn: new Date().toISOString(),
    },
    {
      id: randomUUID(),
      codigo: 'PAT-9012',
      especie: 'Perro',
      nombre: 'Rocky',
      anioNacimiento: 2022,
      color: 'Café',
      costoConsulta: 30.5,
      vacunada: false,
      creadoEn: new Date().toISOString(),
    },
  ];

  // ── CREATE ───────────────────────────────────────────────────────────
  create(dto: CreateMascotaDto): Mascota {
    const codigo = this.normalizarCodigo(dto.codigo);

    // Regla de negocio: el código de historia clínica es único. Esto NO lo
    // puede validar un DTO, porque depende del estado actual del sistema.
    if (this.mascotas.some((m) => m.codigo === codigo)) {
      throw new ConflictException(`Ya existe una mascota con el código ${codigo}`);
    }

    const mascota: Mascota = {
      id: randomUUID(),
      codigo,
      especie: dto.especie.trim(),
      nombre: dto.nombre.trim(),
      anioNacimiento: dto.anioNacimiento,
      color: dto.color.trim(),
      costoConsulta: dto.costoConsulta,
      vacunada: dto.vacunada ?? false,
      creadoEn: new Date().toISOString(),
    };

    this.mascotas.push(mascota);
    return mascota;
  }

  // ── READ (lista con filtros) ─────────────────────────────────────────
  findAll(filtro: FiltroMascotasDto): { total: number; items: Mascota[] } {
    let resultado = [...this.mascotas];

    if (filtro.especie) {
      const especie = filtro.especie.toLowerCase();
      resultado = resultado.filter((m) => m.especie.toLowerCase() === especie);
    }

    if (filtro.anioMin !== undefined) {
      resultado = resultado.filter((m) => m.anioNacimiento >= filtro.anioMin!);
    }

    if (filtro.anioMax !== undefined) {
      resultado = resultado.filter((m) => m.anioNacimiento <= filtro.anioMax!);
    }

    if (filtro.vacunada !== undefined) {
      resultado = resultado.filter((m) => m.vacunada === filtro.vacunada);
    }

    if (filtro.buscar) {
      const texto = filtro.buscar.toLowerCase();
      resultado = resultado.filter(
        (m) =>
          m.especie.toLowerCase().includes(texto) ||
          m.nombre.toLowerCase().includes(texto) ||
          m.codigo.toLowerCase().includes(texto),
      );
    }

    if (filtro.ordenarPor) {
      const campo = filtro.ordenarPor;
      const direccion = filtro.orden === 'DESC' ? -1 : 1;
      resultado.sort((a, b) => {
        const x = a[campo];
        const y = b[campo];
        if (typeof x === 'number' && typeof y === 'number') {
          return (x - y) * direccion;
        }
        return String(x).localeCompare(String(y)) * direccion;
      });
    }

    return { total: resultado.length, items: resultado };
  }

  // ── READ (una) ───────────────────────────────────────────────────────
  findOne(id: string): Mascota {
    const mascota = this.mascotas.find((m) => m.id === id);
    if (!mascota) {
      throw new NotFoundException(`No existe una mascota con el id ${id}`);
    }
    return mascota;
  }

  findByCodigo(codigo: string): Mascota {
    const normalizado = this.normalizarCodigo(codigo);
    const mascota = this.mascotas.find((m) => m.codigo === normalizado);
    if (!mascota) {
      throw new NotFoundException(
        `No existe una mascota con el código ${normalizado}`,
      );
    }
    return mascota;
  }

  // ── UPDATE parcial (PATCH) ───────────────────────────────────────────
  update(id: string, dto: UpdateMascotaDto): Mascota {
    const mascota = this.findOne(id); // reutiliza el 404

    if (dto.codigo) {
      const codigo = this.normalizarCodigo(dto.codigo);
      // El código nuevo no puede ser el de OTRA mascota. El `m.id !== id`
      // permite "cambiarlo" por el mismo que ya tiene sin dar conflicto.
      if (this.mascotas.some((m) => m.codigo === codigo && m.id !== id)) {
        throw new ConflictException(
          `Ya existe otra mascota con el código ${codigo}`,
        );
      }
      mascota.codigo = codigo;
    }

    // Solo sobrescribimos los campos que llegaron.
    if (dto.especie !== undefined) mascota.especie = dto.especie.trim();
    if (dto.nombre !== undefined) mascota.nombre = dto.nombre.trim();
    if (dto.anioNacimiento !== undefined) {
      mascota.anioNacimiento = dto.anioNacimiento;
    }
    if (dto.color !== undefined) mascota.color = dto.color.trim();
    if (dto.costoConsulta !== undefined) {
      mascota.costoConsulta = dto.costoConsulta;
    }
    if (dto.vacunada !== undefined) mascota.vacunada = dto.vacunada;

    return mascota;
  }

  // ── REPLACE total (PUT) ──────────────────────────────────────────────
  replace(id: string, dto: CreateMascotaDto): Mascota {
    const indice = this.mascotas.findIndex((m) => m.id === id);
    if (indice === -1) {
      throw new NotFoundException(`No existe una mascota con el id ${id}`);
    }

    const codigo = this.normalizarCodigo(dto.codigo);
    if (this.mascotas.some((m) => m.codigo === codigo && m.id !== id)) {
      throw new ConflictException(
        `Ya existe otra mascota con el código ${codigo}`,
      );
    }

    // PUT reemplaza el recurso completo. Conservamos solo id y creadoEn,
    // que son del sistema y no del cliente.
    const reemplazo: Mascota = {
      id: this.mascotas[indice].id,
      creadoEn: this.mascotas[indice].creadoEn,
      codigo,
      especie: dto.especie.trim(),
      nombre: dto.nombre.trim(),
      anioNacimiento: dto.anioNacimiento,
      color: dto.color.trim(),
      costoConsulta: dto.costoConsulta,
      vacunada: dto.vacunada ?? false,
    };

    this.mascotas[indice] = reemplazo;
    return reemplazo;
  }

  // ── DELETE ───────────────────────────────────────────────────────────
  remove(id: string): void {
    const indice = this.mascotas.findIndex((m) => m.id === id);
    if (indice === -1) {
      throw new NotFoundException(`No existe una mascota con el id ${id}`);
    }
    this.mascotas.splice(indice, 1);
  }

  // ── Resumen agregado, para practicar reduce() ────────────────────────
  resumen() {
    const total = this.mascotas.length;
    if (total === 0) {
      return { total: 0, vacunadas: 0, costoPromedio: 0, porEspecie: {} };
    }

    const porEspecie = this.mascotas.reduce<Record<string, number>>(
      (acc, m) => {
        acc[m.especie] = (acc[m.especie] ?? 0) + 1;
        return acc;
      },
      {},
    );

    const sumaCostos = this.mascotas.reduce(
      (acc, m) => acc + m.costoConsulta,
      0,
    );

    return {
      total,
      vacunadas: this.mascotas.filter((m) => m.vacunada).length,
      costoPromedio: Number((sumaCostos / total).toFixed(2)),
      anioMasAntiguo: Math.min(...this.mascotas.map((m) => m.anioNacimiento)),
      anioMasNuevo: Math.max(...this.mascotas.map((m) => m.anioNacimiento)),
      porEspecie,
    };
  }

  // ── Utilidad privada ─────────────────────────────────────────────────
  /** "pat1234" y "pat-1234" son el mismo código. Lo guardamos siempre igual. */
  private normalizarCodigo(codigo: string): string {
    const limpio = codigo.toUpperCase().replace(/[^A-Z0-9]/g, '');
    return `${limpio.slice(0, 3)}-${limpio.slice(3)}`;
  }
}
