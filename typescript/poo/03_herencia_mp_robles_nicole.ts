class Mascota {
    constructor(
        public nombre: string,
        protected energia: number
    ) {

    }
    obtenerEnergia(): number {
        return this.energia;
    }
    descansar(cantidad: number = 20): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Cantidad de descanso inválida");
        }
        this.energia += cantidad;
    }
    gastarEnergia(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Cantidad de energía inválida");
        }
        if (cantidad > this.energia) {
            throw new Error(`${this.nombre} está muy cansado`);
        }
        this.energia -= cantidad;
    }
}

class Perro extends Mascota {
    constructor(nombre: string, energia: number) {
        super(nombre, energia);
    }
    traerPelota(): number {
        this.gastarEnergia(30);
        return 10;
    }
    paseo(): number {
        this.gastarEnergia(50);
        return 3;
    }
}

class Gato extends Mascota {
    constructor(nombre: string, energia: number) {
        super(nombre, energia);
    }
    cazarRaton(): number {
        this.gastarEnergia(15);
        return 1;
    }
}

const max = new Perro("Max", 100);
const michi = new Gato("Michi", 60);
console.log(`Pelotas que trajo ${max.nombre}:`, max.traerPelota());
console.log(`Kilómetros que caminó ${max.nombre}:`, max.paseo());
console.log(`Ratones que cazó ${michi.nombre}:`, michi.cazarRaton());
max.descansar();
console.log(`Energía de ${max.nombre}:`, max.obtenerEnergia());
console.log(`Energía de ${michi.nombre}:`, michi.obtenerEnergia());
