export default class Usuario {
    constructor(id, nombre) {
        this.id = id;
        this.nombre = nombre;
        this.historial = [];
    }
    registrarAccion(accion) { this.historial.push(accion); }
}
