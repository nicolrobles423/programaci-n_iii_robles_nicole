class RobotGuerrero {
    constructor(
        public nombre: string, 
        protected energia: number

    ){
    
    }
    obtenerEnergia(): number {
        return this.energia;
    }
    recargar(cantidad: number = 2000): void {
        if(!Number(isFinite(cantidad) || cantidad <= 0)){
            throw new Error("Cantidad de recarga inválida");
        }
        this.energia += cantidad;
    }
    consumir(cantidad: number): void {
        if(!Number(isFinite(cantidad) || cantidad <= 0)){
            throw new Error("Cantidad de consumo inválida");
        }
        this.energia -= cantidad;
    }
    atacar(): number {
        this.consumir(500)
        return 1000;
    }
}

class MazingerZ extends RobotGuerrero {
    constructor(eneergia: number){
        super("Mazinger Z", eneergia);
    }
    rayoFotonico(): number {
        this.consumir(1000);
        return 4000;
    }
    override atacar(){
        this.consumir(4000);
        return 7000;

    }
}

class AfroditaA extends RobotGuerrero {
    constructor(energia: number){
        super("Afrodita A", energia);
    }
    lanzaMisiles(): number {
        this.consumir(1500);
        return 8500;
    }
    override atacar(): number {
        this.consumir(3000);
        return 5000;
    }
}

const mazinger = new MazingerZ(15000);
const afrodita = new AfroditaA(8000);
console.log(mazinger.atacar());
console.log(afrodita.atacar());