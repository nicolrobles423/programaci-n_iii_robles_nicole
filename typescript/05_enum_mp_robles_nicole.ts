console.log("Enumeraciones en TypeScript:");
enum Especie {
    Perro = "Perro",
    Gato = "Gato",
    Conejo = "Conejo",
}

const especieMax: Especie = Especie.Perro;
console.log(`Especie de Max: ${especieMax}`);

enum EstadoCita {
    Agendada = 1,
    Atendida,
    Cancelada,
}

const estadoCitaMichi: EstadoCita = EstadoCita.Agendada;
console.log(`Estado de la cita de Michi: ${estadoCitaMichi}`);


console.log("Uniones en TypeScript:");
type CodigoPaciente = number | string;

const codigo1: CodigoPaciente = 101;
console.log(`Código de Rocky: ${codigo1}`);

const codigo2: CodigoPaciente = "PF-102";
console.log(`Código de Luna: ${codigo2}`);

type ResultadoExamen = "Negativo" | "Positivo";

const resultado1: ResultadoExamen = "Negativo";
console.log(`Resultado del examen de Max: ${resultado1}`);

console.log("Uniones de Literal types en TypeScript:");
type Area = "Consulta" | "Cirugía" | "Peluquería" | "Vacunación";

const area1: Area = "Consulta";
console.log(`Área 1: ${area1}`);

const area2: Area = "Vacunación";
console.log(`Área 2: ${area2}`);
type NivelDolor = 1 | 2 | 3 | 4 | 5;
const dolorRocky: NivelDolor = 3;
console.log(`Nivel de dolor de Rocky: ${dolorRocky}`);
