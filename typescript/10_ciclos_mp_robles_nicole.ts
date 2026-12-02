const temperaturas: number[] = [38.5, -1, 39.8, 0, 38.9, 40.2, 37.9, -5, 39.1];

let temperaturasNormales: number = 0;
let temperaturasConFiebre: number = 0;
let lecturasInvalidas: number = 0;

for (const temperatura of temperaturas) {
    if (temperatura <= 0) {
        lecturasInvalidas++;
        console.log(`Lectura inválida: ${temperatura}`);
    } else if (temperatura <= 39.2) {
        temperaturasNormales++;
        console.log(`Temperatura normal: ${temperatura} °C`);
    } else {
        temperaturasConFiebre++;
        console.log(`Temperatura con fiebre: ${temperatura} °C`);
    }
}

console.log(`Total de temperaturas normales: ${temperaturasNormales}`);
console.log(`Total de temperaturas con fiebre: ${temperaturasConFiebre}`);
console.log(`Total de lecturas inválidas: ${lecturasInvalidas}`);
