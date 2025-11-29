export default class Prestamo {
    constructor(libro, usuario, fechaPrestamo = new Date()) {
        this.libro = libro;
        this.usuario = usuario;
        this.fechaPrestamo = fechaPrestamo;
        this.fechaDevolucion = null;
        this.multa = 0;
    }
    _diasTranscurridos() {
        if (!this.fechaDevolucion) return 0;
        const diff = this.fechaDevolucion - this.fechaPrestamo;
        return Math.floor(diff / (1000 * 60 * 60 * 24));
    }
    calcularMulta = () => {
        const dias = this._diasTranscurridos();
        const retraso = dias - 15;
        return retraso > 0 ? retraso * 2 : 0;
    };
    registrarDevolucion() {
        this.fechaDevolucion = new Date();
        this.multa = this.calcularMulta();
        this.libro.prestado = false;
        this.usuario.registrarAccion(
            `Devolvió '${this.libro.titulo}' con multa: $${this.multa}`
        );
    }
    infoPrestamo() {
        const estado = () => (this.fechaDevolucion ? "Devuelto" : "En préstamo");
        return `
Préstamo:
 Libro: ${this.libro.titulo}
 Usuario: ${this.usuario.nombre}
 Fecha préstamo: ${this.fechaPrestamo.toLocaleDateString()}
 Estado: ${estado()}
 Multa: $${this.multa}
`;
    }
}
