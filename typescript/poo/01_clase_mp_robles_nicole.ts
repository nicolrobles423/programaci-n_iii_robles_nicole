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
