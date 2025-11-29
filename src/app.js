import { generarId, imprimirTitulo, fechaActual } from "./helpers/Funciones.js";
import Libro from "./entidades/Libro.js";
import Usuario from "./entidades/Usuario.js";
import BibliotecaService from "./servicios/BibliotecaService.js";

imprimirTitulo("Sistema Biblioteca");
console.log("Fecha:", fechaActual());

const biblioteca = new BibliotecaService();

const libro1 = new Libro(generarId(), "El Principito", "Saint-Exupéry");
const usuario1 = new Usuario(generarId(), "Estefanny");

biblioteca.agregarLibro(libro1);
biblioteca.agregarUsuario(usuario1);

imprimirTitulo("Registro de préstamo");
const prestamo = biblioteca.registrarPrestamo(libro1.id, usuario1.id);
console.log(prestamo.infoPrestamo());

setTimeout(() => {
    imprimirTitulo("Simulando devolución (20 días después)");
    prestamo.fechaPrestamo = new Date(Date.now() - (20 * 24 * 60 * 60 * 1000));
    prestamo.registrarDevolucion();
    console.log(prestamo.infoPrestamo());

    imprimirTitulo("Préstamos por usuario");
    biblioteca.buscarPrestamosPorUsuario(usuario1.id, (prestamos) => {
        prestamos.forEach(p => console.log(p.infoPrestamo()));
    });

    imprimirTitulo("Multas totales");
    console.log("$" + biblioteca.calcularMultasPendientes());
}, 2000);
