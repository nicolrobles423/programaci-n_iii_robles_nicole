console.log('Inicialdo sistema fetónico....');
try {
    const lectura = '{"Energia":}';
    const datos = JSON.parse(lectura);
    console.log("Datos leídos correctamente:", datos);
} catch (error) {
    console.error("Error al leer los datos:", error);
} finally {
    console.log("Finalizando sistema fetónico....");;
}
console.log("Sistema fetónico finalizado.");

function calcularEnerdiaRestante(energia: number, consumo: number, reserva: number): number {
    if (consumo > energia) {
        throw new Error("El consumo no puede ser mayor que la energía disponible.");
    }
    return energia - consumo - reserva;
}

try {
    const energiaRestante = calcularEnerdiaRestante(7000, 3000, 1000);
    console.log("Energía restante:", energiaRestante);
} catch (error) {
    console.error("Error al calcular la energía restante:", error);
}