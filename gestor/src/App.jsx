import { useState } from 'react';
import { Package } from 'lucide-react';
import { PRODUCTOS_INICIALES } from './productos.js';
import { FormularioProducto } from './components/FormularioProducto.jsx';
import { TablaProductos } from './components/TablaProductos.jsx';

export default function App() {
  const [productos, setProductos] = useState(PRODUCTOS_INICIALES);

  function registrar(producto) {
    setProductos(actuales => {
      const codigo = actuales.reduce((mayor, fila) => Math.max(mayor, fila.codigo), 0) + 1;
      return [...actuales, { ...producto, codigo }];
    });
  }

  return (
    <>
      <header className="border-b border-[#dce3db] bg-[#fffefa]">
        <div className="mx-auto flex max-w-[1220px] items-center gap-3 px-5 py-4 sm:px-9">
          <span className="grid size-8 place-items-center rounded-lg bg-[#244635] text-white"><Package size={17} aria-hidden="true" /></span>
          <span className="text-sm font-black tracking-[.19em] text-[#244635]">LUMA</span>
          <span className="ml-auto text-xs font-semibold text-[#506359] sm:text-sm">Catálogo comercial</span>
        </div>
      </header>
      <main className="mx-auto max-w-[1220px] px-5 pt-8 pb-12 sm:px-9">
        <section className="hero grid items-center gap-6 p-6 sm:grid-cols-[1fr_auto] sm:p-9">
          <div className="relative">
            <h1 className="text-[clamp(2.1rem,6vw,4.35rem)] leading-[1.02] font-bold tracking-[-.054em]">Gestión de productos</h1>
            <p className="mt-3 max-w-[45ch] text-sm leading-relaxed text-[#e5eddd] sm:text-base">
              Consulta el catálogo y registra productos de venta.
            </p>
          </div>
          <div className="relative flex w-fit items-center gap-4 rounded-xl border border-white/25 bg-[#214135] p-4 text-[#f5f6eb]">
            <strong data-testid="total" className="text-4xl leading-none font-semibold tabular-nums">{productos.length}</strong>
            <span className="max-w-20 text-xs leading-snug font-medium">Productos en catálogo</span>
          </div>
        </section>
        <p className="mt-4 flex gap-2 text-sm text-[#44594d]">
          <span className="mt-[.43rem] size-2 shrink-0 rounded-full bg-[#9d6827]" aria-hidden="true" />
          <span>Modo de práctica. Los registros agregados se reinician al recargar.</span>
        </p>
        <div className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_350px]">
          <TablaProductos productos={productos} />
          <FormularioProducto registrar={registrar} />
        </div>
      </main>
    </>
  );
}
