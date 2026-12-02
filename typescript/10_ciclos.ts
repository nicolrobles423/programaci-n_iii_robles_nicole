const lecturasRadar: number[] = [450,-1,788, 0, 1200, 1500, 2000, -50, 650];

let objetosValidos: number = 0;
let objetosEnAlcance: number = 0;
let lecturasInvalidas: number = 0;

for (const distancia of lecturasRadar) {
    if (distancia < 0) {
        lecturasInvalidas++;
        console.log(`Lectura inválida: ${distancia}`);
    } else if (distancia <= 1000) {
        objetosEnAlcance++;
        console.log(`Objeto en alcance: ${distancia}`);
    } else {
        objetosValidos++;
        console.log(`Objeto válido: ${distancia}`);
    }
}

console.log(`Total de objetos válidos: ${objetosValidos}`);
console.log(`Total de objetos en alcance: ${objetosEnAlcance}`);
console.log(`Total de lecturas inválidas: ${lecturasInvalidas}`);