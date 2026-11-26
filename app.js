import pc from "picocolors";
import {formatearPrecio, formatearNombre, calcularIva, totalConIva} from "./utils/formato.js";
import {productos} from "./data/productos.js";
import {buscarPorId, listarAgotados, valorInventario, listarPorCategoria, 
    buscarPorNombre, vender} from "./servicios/inventario.js";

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

console.log("--- Pruebas de IVA ---");
console.log("IVA de 10000:", formatearPrecio(calcularIva(10000)));
console.log("Total con IVA:", formatearPrecio(totalConIva(10000)));

console.log("---Pruebas Mision 2---");
console.log("Buscar Leche: ", buscarPorNombre("lec"));
console.log("Vender ID 3 (2 und)", vender(3,2));

console.log("--- Comandos por Consola (Misión 3) ---");
const [, , comando, arg1, arg2] = process.argv;

if (comando === "vender"){
    const venta =   vender(Number(arg1), Number(arg2));
    console.log(venta ? pc.green(`Vendido: ${venta.nombre} (Quedan: ${venta.cantidad})`) : pc.red("Stock insuficiente o producto no existe"))
}else if (comando === "buscar"){
    console.table(buscarPorNombre(arg1 || ""));
}