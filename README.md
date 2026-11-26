# Tienda de Barrio API

Proyecto desarrollado en Node.js para la gestión básica de inventario, cálculo de impuestos (IVA) y registro de ventas de una tienda de barrio desde la consola.

## Estructura del proyecto

* `app.js`: Punto de entrada principal y manejo de comandos por terminal.
* `data/`: Almacenamiento de datos del inventario.
* `servicios/`: Lógica de negocio para búsqueda y venta de productos.
* `utils/`: Funciones auxiliares para formateo y cálculo de IVA.

## Requisitos previos

* Tener instalado [Node.js](https://nodejs.org).

## Instalación

1. Clona este repositorio en tu equipo:
   ```bash
   git clone https://github.com
   ```
2. Entra a la carpeta del proyecto e instala las dependencias:
   ```bash
   cd tienda-barrio-api
   npm install
   ```

## Uso y comandos

Ejecuta la aplicación desde la terminal usando `npm start`:

* **Ver inventario o iniciar aplicación:**
  ```bash
  npm start
  ```

* **Vender un producto:**
  ```bash
  npm start -- vender <id_producto> <cantidad>
  ```
  *Ejemplo (vender 2 unidades del producto con ID 3):*
  ```bash
  npm start -- vender 3 2
  ```

## Autor

* **Juan Esteban Giraldo Rodriguez** - Aprendiz ADSO (SENA)
