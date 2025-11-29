import Prestamo from "../entidades/Prestamo.js";

export default class BibliotecaService {
    constructor() {
        this.libros = [];
        this.usuarios = [];
        this.prestamos = [];
    }
    agregarLibro(libro) { this.libros.push(libro); }
    agregarUsuario(usuario) { this.usuarios.push(usuario); }
    registrarPrestamo = (libroId, usuarioId) => {
        const libro = this.libros.find(l => l.id === libroId);
        const usuario = this.usuarios.find(u => u.id === usuarioId);
        if (!libro || !usuario || libro.prestado) {
            console.log("No se puede registrar el préstamo.");
            return null;
        }
        libro.prestado = true;
        const prestamo = new Prestamo(libro, usuario);
        this.prestamos.push(prestamo);
        usuario.registrarAccion(`Prestó '${libro.titulo}'`);
        return prestamo;
    };
    buscarPrestamosPorUsuario(usuarioId, callback) {
        const resultados = this.prestamos.filter(p => p.usuario.id === usuarioId);
        callback(resultados);
    }
    calcularMultasPendientes = () =>
        this.prestamos.reduce((total, p) => total + p.multa, 0);
}
