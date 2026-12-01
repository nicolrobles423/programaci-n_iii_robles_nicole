type Consultorio = [number, number];
const consultorioMax: Consultorio = [1, 2];
console.log("Consultorio de Max (piso, número):", consultorioMax);

const consultorioMichi: Consultorio = [2, 5];
console.log("Consultorio de Michi (piso, número):", consultorioMichi);

// Accediendo a los elementos de la tupla
console.log("Piso:", consultorioMax[0]);
console.log("Número:", consultorioMax[1]);

// Modificando los elementos de la tupla
consultorioMax[0] = 3;
consultorioMax[1] = 7;
console.log("Consultorio de Max modificado:", consultorioMax);

// Longitud de la tupla
console.log("Longitud de la tupla:", consultorioMax.length);

type SignosVitales = [number, number, number];
const signosRocky: SignosVitales = [38.5, 90, 20];
console.log("Signos vitales de Rocky:", signosRocky);

// Accediendo a los elementos de la tupla
console.log("Temperatura:", signosRocky[0]);
console.log("Pulso:", signosRocky[1]);
console.log("Respiración:", signosRocky[2]);

const dato: [string, number] = ["Peso", 25];
console.log("Dato de Rocky:", dato);

// Accediendo a los elementos de la tupla
console.log("Etiqueta:", dato[0]);
console.log("Valor:", dato[1]);

// Modificando los elementos de la tupla
dato[0] = "Edad";
dato[1] = 5;
console.log("Dato de Rocky modificado:", dato);

const dosisTotal: number = 10;
const numeroDias: number = 5;
const dosisResultado: [number, string] = numeroDias === 0
            ? [0, "Error: División por cero"]
            : [dosisTotal / numeroDias, "Exitoso"];
const [dosisDiaria, estado] = dosisResultado;
if (estado === "Exitoso") {
    console.log("Dosis diaria de Luna (ml):", dosisDiaria);
} else {
    console.log(estado);
}
