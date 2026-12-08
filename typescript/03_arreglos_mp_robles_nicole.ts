const pesos: number[] = [32, 4, 25, 6, 12];
console.log("Arreglo de pesos:", pesos);

const pacientes: Array<string> = ["Max", "Michi", "Rocky"];
console.log("Arreglo de pacientes:", pacientes);

const vacunados: boolean[] = [true, false, true];
console.log("Arreglo de vacunados:", vacunados);

// Accediendo a elementos del arreglo
console.log("Primer peso:", pesos[0]);
console.log("Segundo paciente:", pacientes[1]);
console.log("Tercer valor de vacunado:", vacunados[2]);

// Modificando elementos del arreglo
pesos[2] = 26;
console.log("Arreglo de pesos modificado:", pesos);

// Incluir un nuevo elemento al arreglo
pacientes.push("Luna");
console.log("Arreglo de pacientes modificado:", pacientes);

// Eliminando el último elemento del arreglo
vacunados.pop();
console.log("Arreglo de vacunados modificado:", vacunados);

// Longitud del arreglo
console.log("Longitud del arreglo de pesos:", pesos.length);
console.log("Longitud del arreglo de pacientes:", pacientes.length);
console.log("Longitud del arreglo de vacunados:", vacunados.length);


type Servicio = {
  id: number;
  nombre: string;
  precio: number;
  disponible: boolean;
};
const servicio1: Servicio = { id: 1, nombre: "Consulta general", precio: 25, disponible: true };
console.log("Servicio 1:", servicio1);

const servicio2: Servicio = { id: 2, nombre: "Cirugía", precio: 150, disponible: false };
console.log("Servicio 2:", servicio2);

const servicio3: Servicio = { id: 3, nombre: "Baño y corte", precio: 15, disponible: true };
console.log("Servicio 3:", servicio3);

const catalogo: Servicio[] = [
  { id: 1, nombre: "Vacuna antirrábica", precio: 12.5, disponible: true },
  { id: 2, nombre: "Desparasitación", precio: 8.75, disponible: false },
  { id: 3, nombre: "Radiografía", precio: 40.99, disponible: true },
];

console.log("Catálogo de servicios:", catalogo);

if (catalogo.length > 0) {
  console.log("Primer servicio del catálogo:", catalogo[0]);
  console.log("Segundo servicio del catálogo:", catalogo[1]);
  console.log("Tercer servicio del catálogo:", catalogo[2]);
} else {
  console.log("El catálogo está vacío.");
}

// Filtrando servicios disponibles
const serviciosDisponibles: Servicio[] = catalogo.filter(servicio => servicio.disponible);
console.log("Servicios disponibles:", serviciosDisponibles);

// Mapeando nombres de servicios
const nombresServicios: string[] = catalogo.map(servicio => servicio.nombre);
console.log("Nombres de servicios:", nombresServicios);
