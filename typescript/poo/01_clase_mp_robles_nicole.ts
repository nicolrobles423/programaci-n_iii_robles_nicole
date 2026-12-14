class Mascota {
    nombre: string;
    peso: number;
    constructor(nombre: string, peso: number) {
        this.nombre = nombre;
        this.peso = peso;
    }

    bajarPeso(kilos: number, minimo: number): void {
        if (this.peso - kilos < minimo) {
            throw new Error(`${this.nombre} no puede bajar por debajo de ${minimo} kg.`);
        }
        this.peso -= kilos;
        console.log(`${this.nombre} bajó de peso. Peso actual: ${this.peso} kg`);
    }
}
const max = new Mascota("Max", 32);
const michi = new Mascota("Michi", 4);
const rocky = new Mascota("Rocky", 25);

console.log("Nombre de la mascota:", max.nombre);
console.log("Peso de la mascota:", max.peso);
console.log("Otras mascotas:", michi.nombre, rocky.nombre);

max.bajarPeso(2, 28);

class Paciente {
  nombre: string;
  temperatura: number;
  pulso: number;
  veterinario: string | null;

  constructor(
    nombre: string,
    temperatura: number = 38.5,
    pulso: number = 90,
    veterinario?: string | null
  ) {
    this.nombre = nombre;
    this.temperatura = temperatura;
    this.pulso = pulso;
    this.veterinario = veterinario ?? null;
  }

  puedeSerVacunado(): void {
    if (this.temperatura < 39.2 && this.pulso < 120) {
      console.log(`${this.nombre} puede vacunarse hoy.`);
    } else {
      console.log(`${this.nombre} no puede vacunarse hoy.`);
    }
  }

  obtenerVeterinario(): string {
    return this.veterinario ?? "Sin veterinario asignado";
  }
}

const paciente1: Paciente = new Paciente("Luna", 38.7, 100, "Dra. Nicole");
paciente1.puedeSerVacunado();
console.log(paciente1.obtenerVeterinario());

const paciente2: Paciente = new Paciente("Rocky", 39.8);
paciente2.puedeSerVacunado();
console.log(paciente2.obtenerVeterinario());
