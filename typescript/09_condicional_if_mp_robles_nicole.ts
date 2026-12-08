const dolor: number = 80;
const fiebre: number = 60;
const deshidratacion: number = 70;

const nivelUrgencia: number = dolor + fiebre + deshidratacion;

let clasificacion: "Baja" | "Media" | "Alta" | "Crítica";

if (nivelUrgencia < 100) {
  clasificacion = "Baja";
} else if (nivelUrgencia < 200) {
  clasificacion = "Media";
} else if (nivelUrgencia < 300) {
  clasificacion = "Alta";
} else {
  clasificacion = "Crítica";
}

console.log(`Nivel de urgencia de Rocky: ${nivelUrgencia}, Clasificación: ${clasificacion}`);


const stockVacunas: number = 70;
const vacunasDelDia: number = 30;
const reservaVacunas: number = 10;

const estadoStock: string = stockVacunas - vacunasDelDia >= reservaVacunas
    ? "Stock suficiente"
    : "Alerta de stock";
console.log(`Estado del stock de vacunas: ${estadoStock}`);


const pesoBalanza: number | null = null;

const pesoUltimoControl: number = 32;

const pesoEstimado: number = pesoBalanza ?? pesoUltimoControl;
console.log(`Peso estimado de Max: ${pesoEstimado} kg`);
