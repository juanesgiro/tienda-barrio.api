import pc from "picocolors";
import {formatearPrecio} from "./utils/formato.js";
import {formatearNombre} from "./utils/formato.js";
import {productos} from "./data/productos.js";
import {buscarPorId, listarAgotados, valorInventario} from "./servicios/inventario.js";
import { listarPorCategoria } from "./servicios/inventario.js";

console.log(pc.green("API Mi Tienda"));
console.log(pc.yellow("En construcción"));  
console.log(formatearPrecio(8400));
console.table(productos);

console.log("---Lista de Productos---");

productos.forEach((producto) => {
    console.log(`${producto.nombre} - ${formatearPrecio(producto.precio)}`)
});

console.log("--- Pruebas de Inventario ---");
console.log("Producto ID 3:", buscarPorId(3));
console.log("Productos agotados:", listarAgotados());
console.log("Valor total inventario:", formatearPrecio(valorInventario()));
console.log("Categoria granos: ", listarPorCategoria("Granos").length);