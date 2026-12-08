class Rotot{
    nombre: string;
    energia: number;
    constructor(nombre: string, energia: number){
        this.nombre = nombre;
        this.energia = energia;
    }

    atacar(consumo: number, reserva: number): void{
        if (consumo > this.energia) {
            throw new Error(`El consumo no puede ser mayor que la energía disponible.`);
        }
        this.energia -= consumo + reserva;
        console.log(`${this.nombre} ha atacado. Energía restante: ${this.energia}kWh`);
    }
}
const mazinger = new Rotot("Mazinger Z", 7000);
const afrodita = new Rotot("Afrodita A", 5000);
const  greatMazinger = new Rotot("Great Mazinger",6000);

console.log('Nombre del robot:', mazinger.nombre);
console.log('Energia del robot:', mazinger.energia);

mazinger.atacar(3000, 1000);

class BestiaMecanica {
  nombre: string;
  energia: number;
  temperatura: number;
  piloto?: string | null;

  constructor(
    nombre: string,
    energia: number = 40,
    temperatura: number = 48,
    piloto?: string | null
  ) {
    this.nombre = nombre;
    this.energia = energia;
    this.temperatura = temperatura;
    this.piloto = piloto ?? null;
  }

  puedeAtacar(): void {
    if (this.energia > 80 && this.temperatura < 50) {
      console.log(`${this.nombre} preparado para atacar.`);
    } else {
      console.log(`${this.nombre} no puede atacar.`);
    }
  }

  obtenerPiloto(): string {
    return this.piloto ?? "Sin piloto asignado";
  }
}

const bestial: BestiaMecanica = new BestiaMecanica("K-78", 90, 45, "Koji Kabuto");
bestial.puedeAtacar();
console.log(bestial.obtenerPiloto());

const bestia2: BestiaMecanica = new BestiaMecanica("K-79");
bestia2.puedeAtacar();
console.log(bestia2.obtenerPiloto());