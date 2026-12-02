function calcularConsumo(potencia: number, tiempo: number): number {
    return potencia * tiempo;
}

const potenciaMotor: number = 150; // en kW
const tiempoVuelo: number = 2; // en horas
const consumoTotal: number = calcularConsumo(potenciaMotor, tiempoVuelo);
console.log(`Consumo total de energía: ${consumoTotal} kWh`);

function calcularPotencoaEfectiva(
    potenciaNominal: number, eficiencia: number,perdidas: number): number {
    return potenciaNominal * eficiencia - perdidas;
}

const potenciaNominal: number = 200; // en kW
const eficiencia: number = 0.85; // 85% de eficiencia
const perdidas: number = 10; // en kW

const potenciaEfectiva: number = calcularPotencoaEfectiva(potenciaNominal, eficiencia, perdidas);
console.log(`Potencia efectiva: ${potenciaEfectiva} kW`);


function puedeAtacar(
    energia: number, consumo: number, reserva: number, temperatura: number, incrementoTecnico: number)
    : boolean {
    const energiaDisponible: number = energia - consumo;
    return energiaDisponible >= reserva && temperatura <= 100 + incrementoTecnico;
}
const autorizado: boolean = puedeAtacar(7000, 3000, 1000, 90, 5);
console.log(`¿Puede atacar? ${autorizado ? "Sí" : "No"}`);

function calcularBalance(produccion: number, consumo: number, horas: number):
{
    balancePorHora: number;
    balanceTotal: number;
    superavit: boolean;
    observaciones: string;
} {
    const balancePorHoraCalculado: number = produccion - consumo;
    const balanceTotal: number = balancePorHoraCalculado * horas;
    const superavit: boolean = produccion > consumo;
    const observaciones: string = superavit ? "Producción excede el consumo" : "Consumo excede la producción";
    return { balancePorHora: balancePorHoraCalculado,
        balanceTotal,
        superavit,
        observaciones
    };
}

const balance= calcularBalance(1000, 800, 24);
console.log(balance);
console.log(`Balance por hora: ${balance.balancePorHora} kWh`);
console.log(`Balance total en 24 horas: ${balance.balanceTotal} kWh`);
console.log(`¿Hay superávit? ${balance.superavit ? "Sí" : "No"}`);

interface EstadoVuelo {
    energia: number;
    consumo: number;
    reserva: number;
    temperatura: number;
    incrementoTecnico: number;
}

function evaluarEstadoVuelo(estado: EstadoVuelo): string {
    const { energia, consumo, reserva, temperatura, incrementoTecnico } = estado;
    const puedeAtacar = energia - consumo >= reserva && temperatura <= 100 + incrementoTecnico;

    if (puedeAtacar) {
        return "Vuelo seguro y listo para atacar.";
    } else {
        return "Alerta de energía o temperatura. No se puede atacar.";
    }
}

const estadoActual: EstadoVuelo = {
    energia: 7000,
    consumo: 3000,
    reserva: 1000,
    temperatura: 90,
    incrementoTecnico: 5
};

const mensajeEstado: string = evaluarEstadoVuelo(estadoActual);
console.log(mensajeEstado);