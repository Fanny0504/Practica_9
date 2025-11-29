export default class Libro {
    constructor(id, titulo, autor) {
        this.id = id;
        this.titulo = titulo;
        this.autor = autor;
        this.prestado = false;
    }
    diasPrestamo = () => (this.prestado ? 15 : 0);
    estaDisponible() { return !this.prestado; }
    static validarISBN = (isbn) => /^[0-9]{6}$/.test(isbn);
}
