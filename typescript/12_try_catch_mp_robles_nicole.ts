console.log("Iniciando sistema de historias clínicas....");
try {
    const lectura = '{"paciente":}';
    const datos = JSON.parse(lectura);
    console.log("Datos leídos correctamente:", datos);
} catch (error) {
    if (error instanceof Error) {
        console.error("Error al leer la historia clínica:", error.message);
    }
} finally {
    console.log("Finalizando lectura de historias clínicas....");
}
console.log("Sistema de historias clínicas finalizado.");

function calcularVacunasRestantes(stock: number, aplicadas: number, reserva: number): number {
    if (aplicadas > stock) {
        throw new Error("Las vacunas aplicadas no pueden ser más que el stock disponible.");
    }
    return stock - aplicadas - reserva;
}

try {
    const vacunasRestantes = calcularVacunasRestantes(70, 30, 10);
    console.log("Vacunas restantes:", vacunasRestantes);
    calcularVacunasRestantes(20, 30, 10);
} catch (error) {
    if (error instanceof Error) {
        console.error("Error al calcular las vacunas restantes:", error.message);
    }
}
