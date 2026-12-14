const atenciones = [
    {
        historia: "HC-001",
        mascota: "Max",
        tipo: "consulta",
        horas: 1,
        insumos: 25
    },
    {
        historia: "HC-002",
        mascota: "Rocky",
        tipo: "cirugia",
        horas: 4,
        insumos: 220
    },
    {
        historia: "HC-003",
        mascota: "Michi",
        tipo: "peluqueria",
        horas: 2,
        insumos: 10
    },
    {
        historia: "HC-004",
        mascota: "Luna",
        tipo: "cirugia",
        horas: 6,
        insumos: 380
    },
    {
        historia: "HC-001",
        mascota: "Max",
        tipo: "peluqueria",
        horas: 3,
        insumos: 0
    }
];

// consulta: Dra. Nicole (medicina general), cirugia: Dr. Romeo, peluqueria: Belki
class AtencionVeterinaria {
    public historia: string;
    public mascota: string;
    public tipo: string;
    public horas: number;
    public insumos: number;
    constructor(
        historia: string,
        mascota: string,
        tipo: string,
        horas: number,
        insumos: number
    ) {
        this.historia = historia;
        this.mascota = mascota;
        this.tipo = tipo;
        this.horas = horas;
        this.insumos = insumos;
    }
    calcularHonorarios(): number {
        let tarifa: number = 0;
        switch (this.tipo) {
            case "consulta":
                tarifa = 20;
                break;
            case "cirugia":
                tarifa = 35;
                break;
            case "peluqueria":
                tarifa = 15;
                break;
            default:
                throw new Error("Atención no válida");
        }
        return tarifa * this.horas;
    }
    calcularSubtotal(): number {
        return this.insumos + this.calcularHonorarios();
    }
    calcularDescuento(): number {
        const subtotal = this.calcularSubtotal();
        if (subtotal > 500) {
            return subtotal * 0.15;
        } else if (subtotal > 200) {
            return subtotal * 0.1;
        } else {
            return 0;
        }
    }
    calcularIva(): number {
        const baseImponible = this.calcularSubtotal() - this.calcularDescuento();
        return baseImponible * 0.15;
    }
    calcularTotal(): number {
        return this.calcularSubtotal() - this.calcularDescuento() + this.calcularIva();
    }
}

interface Factura {
    mascota: string;
    historia: string;
    insumos: number;
    honorarios: number;
    subtotal: number;
    descuento: number;
    iva: number;
    total: number;
}

const ordenes: AtencionVeterinaria[] = atenciones.map(
    atencion => new AtencionVeterinaria(
        atencion.historia,
        atencion.mascota,
        atencion.tipo,
        atencion.horas,
        atencion.insumos
    )
);

const facturas: Factura[] = ordenes.map(orden => ({
    mascota: orden.mascota,
    historia: orden.historia,
    insumos: orden.insumos,
    honorarios: orden.calcularHonorarios(),
    subtotal: orden.calcularSubtotal(),
    descuento: orden.calcularDescuento(),
    iva: orden.calcularIva(),
    total: orden.calcularTotal()
}));

console.table(facturas);

let contador: number = 1;
let totalFacturasFor: number = 0;
let facturaMayorFor: Factura | undefined;
for (let factura of facturas) {
    console.log("contador: ", contador);
    console.log("historia: ", factura.historia);
    console.log("mascota: ", factura.mascota);
    console.log("insumos: ", factura.insumos);
    console.log("honorarios: ", factura.honorarios);
    console.log("subtotal: ", factura.subtotal);
    console.log("descuento: ", factura.descuento);
    console.log("iva: ", factura.iva);
    console.log("total: ", factura.total);
    contador++;
    totalFacturasFor += factura.total;
    if (!facturaMayorFor || factura.total > facturaMayorFor.total) {
        facturaMayorFor = factura;
    }
}

const totalFacturas = facturas.reduce((acumulador, factura) => acumulador + factura.total, 0);
console.log("Total facturas: ", totalFacturas.toFixed(2));
console.log("Total de facturas con for: ", totalFacturasFor.toFixed(2));
const promedioFacturacion: number = totalFacturas / facturas.length;
console.log(`Promedio facturación: ${promedioFacturacion.toFixed(2)}`);
const mayorFactura = facturas.reduce((mayor, actual) => {
    if (actual.total > mayor.total) {
        return actual;
    } else {
        return mayor;
    }
});
console.log("Factura con mayor monto: Historia: ", mayorFactura.historia, "Mascota: ", mayorFactura.mascota);
if (facturaMayorFor) {
    console.log("Factura con mayor monto (for): Historia: ", facturaMayorFor.historia, "Mascota: ", facturaMayorFor.mascota);
}

let contadorConsulta: number = 0;
let contadorCirugia: number = 0;
let contadorPeluqueria: number = 0;

for (let atencion of atenciones) {
    if (atencion.tipo === "consulta") {
        contadorConsulta++;
    } else if (atencion.tipo === "cirugia") {
        contadorCirugia++;
    } else if (atencion.tipo === "peluqueria") {
        contadorPeluqueria++;
    }
}

console.log("Total atenciones tipo consulta (Dra. Nicole): ", contadorConsulta);
console.log("Total atenciones tipo cirugía (Dr. Romeo): ", contadorCirugia);
console.log("Total atenciones tipo peluquería (Belki): ", contadorPeluqueria);

const mascotasConDescuento: Factura[] = facturas.filter(factura => factura.descuento > 0);
const reporteDescuentos = mascotasConDescuento.map(
    factura => ({
        historia: factura.historia,
        mascota: factura.mascota,
        descuento: factura.descuento
    })
);

console.table(reporteDescuentos);
