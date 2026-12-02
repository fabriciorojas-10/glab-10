export const CATEGORIAS = ['Bebidas', 'Despensa', 'Frescos', 'Limpieza'];

export const PRODUCTOS_INICIALES = [
  { codigo: 1, descripcion: 'Coca cola', precio: 2.33, categoria: 'Bebidas' },
  { codigo: 2, descripcion: 'Fanta', precio: 1.70, categoria: 'Bebidas' },
  { codigo: 3, descripcion: 'Avena integral', precio: 6.50, categoria: 'Despensa' },
  { codigo: 4, descripcion: 'Yogur natural', precio: 4.80, categoria: 'Frescos' },
  { codigo: 5, descripcion: 'Jabón neutro', precio: 5.20, categoria: 'Limpieza' },
];

export function validarProducto(campos) {
  const descripcion = campos.descripcion.trim();
  const precioTexto = campos.precio.trim();
  const precio = Number(precioTexto.replace(',', '.'));
  const categoria = campos.categoria;
  const errores = {};

  if (descripcion.length < 3 || descripcion.length > 80) {
    errores.descripcion = 'Escribe una descripción de 3 a 80 caracteres.';
  }
  if (!/^\d{1,7}(?:[.,]\d{1,2})?$/.test(precioTexto) || precio <= 0) {
    errores.precio = 'Ingresa un precio mayor que cero con hasta dos decimales.';
  }
  if (!CATEGORIAS.includes(categoria)) {
    errores.categoria = 'Selecciona una categoría.';
  }

  return { producto: { descripcion, precio, categoria }, errores };
}
