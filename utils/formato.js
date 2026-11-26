export const formatearPrecio = (valor) => `$ ${valor.toLocaleString("es-CO")}`;
export const formatearNombre = (texto) => texto.toUpperCase();
export const calcularIva = (precio, porcentaje = 0.19) => precio * porcentaje;
export const totalConIva = (precio, porcentaje = 0.19) => precio + calcularIva(precio, porcentaje);



