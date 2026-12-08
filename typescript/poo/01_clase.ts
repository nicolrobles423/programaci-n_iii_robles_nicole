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
