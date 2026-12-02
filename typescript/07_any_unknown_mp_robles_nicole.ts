let lecturaBalanza: any = "32";
lecturaBalanza = 32;
lecturaBalanza = true;
lecturaBalanza = null;

let lecturaBalanza2: any = "32";
const pesoCollar: number = 2;
const pesoTotal = lecturaBalanza2 + pesoCollar;
console.log(`Peso total (any como texto): ${pesoTotal}`);
lecturaBalanza2 = 32;
const pesoTotal2 = lecturaBalanza2 + pesoCollar;
console.log(`Peso total 2 (any como número): ${pesoTotal2}`);

const lecturaBalanza3: unknown = "32";
if (typeof lecturaBalanza3 === "string") {
  const pesoTotal3 = parseInt(lecturaBalanza3) + pesoCollar;
  console.log(`Peso total 3: ${pesoTotal3}`);
} else {
  console.log("La lectura de la balanza no es un texto válido.");
}


function alertaFiebre(mensaje: string): never {
  throw new Error(mensaje);
}

const temperaturaRocky: number = 39.2;
const limiteFiebre: number = 39.5;
if (temperaturaRocky > limiteFiebre) {
  alertaFiebre("¡Alerta! Rocky tiene fiebre, avisar al Dr. Romeo.");
}

console.log("El sistema de monitoreo de pacientes está funcionando correctamente.");
