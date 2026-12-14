abstract class ServicioVeterinario {
    constructor(
        public nombre: string,
        protected precioBase: number,
        protected duracionMinutos: number
    ) {

    }
    abstract calcularCosto(sesiones: number): number;
    abstract calcularTiempo(sesiones: number): number;

    mostrarInformacion(): void {
        console.log(`Servicio : ${this.nombre}`);
        console.log(`Precio base : $${this.precioBase}`);
        console.log(`Duración : ${this.duracionMinutos} minutos`);
    }
}

class Peluqueria extends ServicioVeterinario {
    override calcularCosto(sesiones: number): number {
        return sesiones * this.precioBase;
    }
    override calcularTiempo(sesiones: number): number {
        return sesiones * this.duracionMinutos;
    }
}

class Fisioterapia extends ServicioVeterinario {
    override calcularCosto(sesiones: number): number {
        // Desde la quinta sesión se aplica un 10% de descuento
        const descuento: number = sesiones >= 5 ? 0.9 : 1;
        return sesiones * this.precioBase * descuento;
    }
    override calcularTiempo(sesiones: number): number {
        // Se suman 10 minutos de evaluación inicial
        return sesiones * this.duracionMinutos + 10;
    }
}

const peluqueria = new Peluqueria("Baño y corte (Belki)", 15, 60);
const fisioterapia = new Fisioterapia("Fisioterapia (Dr. Romeo)", 20, 45);

peluqueria.mostrarInformacion();
console.log(`Costo de 3 sesiones: $${peluqueria.calcularCosto(3)}`);
console.log(`Tiempo de 3 sesiones: ${peluqueria.calcularTiempo(3)} minutos`);

fisioterapia.mostrarInformacion();
console.log(`Costo de 5 sesiones: $${fisioterapia.calcularCosto(5)}`);
console.log(`Tiempo de 5 sesiones: ${fisioterapia.calcularTiempo(5)} minutos`);
