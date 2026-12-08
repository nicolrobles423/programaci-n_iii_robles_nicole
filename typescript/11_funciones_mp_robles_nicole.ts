function calcularAlimento(gramosPorKilo: number, peso: number): number {
    return gramosPorKilo * peso;
}

const gramosPorKilo: number = 15;
const pesoMax: number = 32; // en kg
const alimentoDiario: number = calcularAlimento(gramosPorKilo, pesoMax);
console.log(`Alimento diario de Max: ${alimentoDiario} g`);

function calcularDosisEfectiva(
    dosisBase: number, absorcion: number, perdidas: number): number {
    return dosisBase * absorcion - perdidas;
}

const dosisBase: number = 20; // en mg
const absorcion: number = 0.85; // 85% de absorción
const perdidas: number = 2; // en mg

const dosisEfectiva: number = calcularDosisEfectiva(dosisBase, absorcion, perdidas);
console.log(`Dosis efectiva para Michi: ${dosisEfectiva} mg`);


function puedeOperar(
    peso: number, perdidaSangre: number, pesoMinimo: number, temperatura: number, toleranciaTemperatura: number)
    : boolean {
    const pesoDespues: number = peso - perdidaSangre;
    return pesoDespues >= pesoMinimo && temperatura <= 39 + toleranciaTemperatura;
}
const autorizado: boolean = puedeOperar(25, 0.5, 20, 38.8, 0.5);
console.log(`¿Rocky puede operarse? ${autorizado ? "Sí" : "No"}`);

function calcularBalanceCaja(ingresos: number, gastos: number, dias: number):
{
    balancePorDia: number;
    balanceTotal: number;
    ganancia: boolean;
    observaciones: string;
} {
    const balancePorDia: number = ingresos - gastos;
    const balanceTotal: number = balancePorDia * dias;
    const ganancia: boolean = ingresos > gastos;
    const observaciones: string = ganancia ? "Los ingresos superan los gastos" : "Los gastos superan los ingresos";
    return {
        balancePorDia,
        balanceTotal,
        ganancia,
        observaciones
    };
}

const balance = calcularBalanceCaja(500, 350, 30);
console.log(balance);
console.log(`Balance por día: $${balance.balancePorDia}`);
console.log(`Balance total en 30 días: $${balance.balanceTotal}`);
console.log(`¿Hay ganancia? ${balance.ganancia ? "Sí" : "No"}`);

interface EstadoPaciente {
    peso: number;
    perdidaSangre: number;
    pesoMinimo: number;
    temperatura: number;
    toleranciaTemperatura: number;
}

function evaluarEstadoPaciente(estado: EstadoPaciente): string {
    const { peso, perdidaSangre, pesoMinimo, temperatura, toleranciaTemperatura } = estado;
    const puedeOperar = peso - perdidaSangre >= pesoMinimo && temperatura <= 39 + toleranciaTemperatura;

    if (puedeOperar) {
        return "Paciente estable y listo para la cirugía.";
    } else {
        return "Alerta de peso o temperatura. No se puede operar.";
    }
}

const estadoRocky: EstadoPaciente = {
    peso: 25,
    perdidaSangre: 0.5,
    pesoMinimo: 20,
    temperatura: 38.8,
    toleranciaTemperatura: 0.5
};

const mensajeEstado: string = evaluarEstadoPaciente(estadoRocky);
console.log(mensajeEstado);

let vacunasConsultorio: number = 70; // en unidades
let vacunasBodega: number = 50; // en unidades
const capacidadRefrigerador: number = 100; // en unidades
const reservaBodega: number = 10; // en unidades
function reponerVacunas(cantidadSolicitada: number): void {
    if (!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0) {
        console.log("Cantidad solicitada inválida. Debe ser un número entero positivo.");
        return;
    }
    const espacioDisponible: number = capacidadRefrigerador - vacunasConsultorio;
    if (cantidadSolicitada > espacioDisponible) {
        console.log(`No se puede reponer. Solo hay espacio para ${espacioDisponible} vacunas.`);
        return;
    }
    if (vacunasBodega - cantidadSolicitada < reservaBodega) {
        console.log(`No se puede reponer. La bodega necesita mantener una reserva de ${reservaBodega} vacunas.`);
        return;
    }
    vacunasConsultorio += cantidadSolicitada;
    vacunasBodega -= cantidadSolicitada;
    console.log(`Reposición exitosa. Vacunas en consultorio: ${vacunasConsultorio}, Vacunas en bodega: ${vacunasBodega}`);
}

reponerVacunas(20); // Intento de reposición válido
reponerVacunas(40); // Intento de reposición que excede la capacidad

console.table({ vacunasConsultorio, vacunasBodega });


function calcularCostoConsulta(costoBase: number, descuento: number, recargo?: number): number {
    let costoFinal: number = costoBase * descuento;
    if (recargo !== undefined) {
        costoFinal *= recargo;
    }
    return costoFinal;
}
const costoBase: number = 25;
const descuentoCliente: number = 0.9;
const costoConRecargo: number = calcularCostoConsulta(costoBase, descuentoCliente, 1.5);
console.log(`Costo de la consulta de emergencia (con recargo): $${costoConRecargo.toFixed(2)}`);
const costoSinRecargo: number = calcularCostoConsulta(costoBase, descuentoCliente);
console.log(`Costo de la consulta normal (sin recargo): $${costoSinRecargo.toFixed(2)}`);


function calcularDiasAlimento(
    alimento: number, pesoMascota: number,
    gramosPorKilo: number = 15, reserva: number = 500): number {
    const alimentoUtilizable: number = Math.max(0, alimento - reserva);
    const consumoDiario: number = pesoMascota * gramosPorKilo;
    return alimentoUtilizable / consumoDiario;
}

const alimentoEnBodega: number = 15000; // en gramos
const pesoLuna: number = 12; // en kg
const diasAlimento: number = calcularDiasAlimento(alimentoEnBodega, pesoLuna);
console.log(`Días de alimento para Luna: ${diasAlimento.toFixed(2)}`);
const diasAlimentoConParametros: number = calcularDiasAlimento(alimentoEnBodega, pesoLuna, 20, 1000);
console.log(`Días de alimento para Luna con parámetros personalizados: ${diasAlimentoConParametros.toFixed(2)}`);
