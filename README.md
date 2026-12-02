# GLAB 10 · Componentes y eventos en React

Dos ejercicios reproducibles en Windows con Node.js 24 LTS y npm. Para la API del primer ejercicio también se necesita Python 3.13.

## Tarea con shadcn/ui

Ejecuta `./INICIAR.ps1` en PowerShell y abre [Gestión de productos](http://127.0.0.1:5180/). La página carga cinco productos de ejemplo y permite agregar filas con código automático. El formulario comprueba descripción, precio y categoría. Limpiar restablece los campos y sus mensajes.

Los registros se conservan en el estado de React durante la sesión de la página. Al recargar, vuelve el catálogo inicial. El gestor se puede iniciar con los otros servicios detenidos.

## Procedimiento con Django y React de clase

1. En una terminal ejecuta `./INICIAR.ps1 -Modo API` y abre [la API de productos](http://127.0.0.1:8010/api/producto/).
2. En otra terminal ejecuta `./INICIAR.ps1 -Modo Clasico` y abre [el cliente React](http://localhost:3010/). Fetch realiza una solicitud a Django y muestra la tabla cuando llega el JSON.
3. Detén cada proceso con Ctrl+C en su terminal.

La API presenta dos productos de ejemplo y admite lectura desde los orígenes locales del cliente. La prueba de carga retuvo la solicitud en el navegador hasta capturar el estado de espera. El servicio entrega los datos de inmediato durante el uso normal.

Para reproducir la variante de CORS global de la guía, asigna `$env:LAB10_CORS_GLOBAL = "1"` en la terminal que inicia la API. El modo de demostración afecta solo al GET de los dos productos de ejemplo. Con el valor 0 se aplica la lista de orígenes del cliente.

## Archivos relevantes

- `backend/laboratorio/urls.py` define el endpoint GET y `settings.py` limita el origen de las solicitudes cruzadas.
- `fase-clasica/src/App.js` realiza el fetch desde `componentDidMount` y muestra carga, error o resultado.
- `gestor/src/components/ui/` contiene Button, Input, Label, Card y Table agregados desde el registro de shadcn/ui.
- `gestor/src/components/` separa FormularioProducto de TablaProductos. `gestor/src/productos.js` define las muestras y la validación.
- `gestor/src/App.jsx` conserva el catálogo en `useState`. Dentro de `gestor`, ejecuta `npm.cmd run build` para compilar la interfaz.

## Referencias

- [Instalación de shadcn/ui para Vite](https://ui.shadcn.com/docs/installation/vite)
- [Ciclo de vida de componentes de clase en React](https://react.dev/reference/react/Component#componentdidmount)
- [Configuración de django-cors-headers](https://pypi.org/project/django-cors-headers/4.9.0/)
