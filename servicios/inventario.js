import {productos} from "../data/productos.js";

export const buscarPorId = (id) => productos.find((p) => p.id === id);
export const listarAgotados = () => productos.filter((p) => p.cantidad === 0);
export const valorInventario = () => {return productos.reduce((total, p) => total + p.precio * p.cantidad, 0)};
export const listarPorCategoria = (categoria) =>
  productos.filter((p) => p.categoria.toLowerCase() === categoria.toLowerCase());
export const buscarPorNombre = (nombre) => productos.filter((p) => 
  p.nombre.toLowerCase().includes(nombre.toLowerCase()));
export const vender = (id, cantidad) => {
  const producto = buscarPorId(id);
  if (!producto || producto.cantidad < cantidad) return null;
  producto.cantidad -= cantidad;
  return producto;
}