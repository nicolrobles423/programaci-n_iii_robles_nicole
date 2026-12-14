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
    jugar(): string {
        this.gastarEnergia(10);
        return `${this.nombre} juega en la sala de espera`;
    }
}

class Perro extends Mascota {
    constructor(nombre: string, energia: number) {
        super(nombre, energia);
    }
    paseo(): number {
        this.gastarEnergia(50);
        return 3;
    }
    override jugar(): string {
        this.gastarEnergia(30);
        return `${this.nombre} corre detrás de la pelota`;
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
    override jugar(): string {
        this.gastarEnergia(5);
        return `${this.nombre} persigue un ovillo de lana`;
    }
}

const pacientes: Mascota[] = [
    new Perro("Max", 100),
    new Gato("Michi", 60),
    new Mascota("Luna", 40)
];
for (const paciente of pacientes) {
    console.log(paciente.jugar());
    console.log(`Energía restante de ${paciente.nombre}:`, paciente.obtenerEnergia());
}
