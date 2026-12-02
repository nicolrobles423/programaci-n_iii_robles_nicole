const pesoRecibido: string = "30";
const pesoGanado: number = 2;

// Conversión de string a número usando parseInt
const pesoActual = parseInt(pesoRecibido) + pesoGanado;
console.log(`Peso actual de Max: ${pesoActual} kg`);


// Conversión de string a número usando Number
const pesoActual1 = Number(pesoRecibido) + pesoGanado;
console.log(`Peso actual 1 de Max: ${pesoActual1} kg`);

// Otra forma de conversión usando el operador unario +
const pesoActual2 = +pesoRecibido + pesoGanado;
console.log(`Peso actual 2 de Max: ${pesoActual2} kg`);

// Conversión de número a string
const pesoActualString = pesoActual.toString();
console.log(`Peso actual como string: ${pesoActualString}`);


const pesoMichiString = "4.5";
const pesoMichi = parseFloat(pesoMichiString) + 0.3;
console.log(`Peso de Michi (usando parseFloat): ${pesoMichi} kg`);
