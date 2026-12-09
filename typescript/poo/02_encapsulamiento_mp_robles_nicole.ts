class Refrigerador {
    private vacunas: number;
    private capacidadMaxima: number;

    constructor(
        vacunas: number,
        capacidadMaxima: number
    ) {
        if (!Number.isFinite(capacidadMaxima) ||
            capacidadMaxima <= 0 ||
            !Number.isFinite(vacunas) ||
            vacunas < 0 ||
            vacunas > capacidadMaxima
        ) {
            throw new Error("Configuración del refrigerador inválida");
        }
        this.capacidadMaxima = capacidadMaxima;
        this.vacunas = vacunas;
    }

    obtenerVacunas(): number {
        return this.vacunas;
    }

    agregarVacunas(cantidad: number): void {
        if (this.vacunas + cantidad > this.capacidadMaxima) {
            throw new Error("Capacidad máxima del refrigerador superada");
        }
        this.vacunas += cantidad;
    }

    aplicarVacunas(cantidad: number): void {
        if (cantidad > this.vacunas) {
            throw new Error("Vacunas insuficientes");
        }
        this.vacunas -= cantidad;
    }
}

const refrigerador = new Refrigerador(60, 100);
try {
    refrigerador.agregarVacunas(30);
    refrigerador.aplicarVacunas(40);
    console.log("Vacunas en el refrigerador:", refrigerador.obtenerVacunas());
    refrigerador.aplicarVacunas(80);
} catch (error) {
    if (error instanceof Error) {
        console.error("Error:", error.message);
    }
}
