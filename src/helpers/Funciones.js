export const fechaActual = () => new Date().toLocaleDateString();
export const generarId = () => Math.floor(Math.random() * 100000);
export function imprimirTitulo(titulo) { console.log(`\n===== ${titulo} =====`); }
