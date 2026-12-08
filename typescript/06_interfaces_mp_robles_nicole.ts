type Veterinario = {
  nombre: string;
  edad: number;
  correo: string;
  activo: boolean;
};

const veterinario1: Veterinario = {
  nombre: "Dra. Nicole",
  edad: 28,
  correo: "dra.nicole@patitasfelices.com",
  activo: true
};
console.log(`Veterinario 1: ${veterinario1.nombre}, ${veterinario1.edad} años, ${veterinario1.correo}, ${veterinario1.activo}`);

interface Mascota {
  id: number;
  nombre: string;
  especie: string;
  vacunado: boolean;
}

const mascota1: Mascota = {
  id: 1,
  nombre: "Max",
  especie: "Labrador",
  vacunado: true
};
console.log(`Mascota 1: ${mascota1.nombre}, Especie: ${mascota1.especie}, Vacunado: ${mascota1.vacunado}`);

const mascota2: Mascota = {
  id: 2,
  nombre: "Michi",
  especie: "Gato",
  vacunado: false
};
console.log(`Mascota 2: ${mascota2.nombre}, Especie: ${mascota2.especie}, Vacunado: ${mascota2.vacunado}`);

const mascotas: Array<Mascota> = [mascota1, mascota2];
console.log("Lista de mascotas:");
mascotas.forEach((mascota) => {
  console.log(`- ${mascota.nombre}, Especie: ${mascota.especie}, Vacunado: ${mascota.vacunado}`);
});
