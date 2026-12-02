import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CATEGORIAS, validarProducto } from '../productos.js';

const VACIO = { descripcion: '', precio: '', categoria: '' };

export function FormularioProducto({ registrar }) {
  const [campos, setCampos] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState('');
  const formulario = useRef(null);

  function cambiar(evento) {
    const { name, value } = evento.target;
    setCampos(anterior => ({ ...anterior, [name]: value }));
    setErrores(anterior => ({ ...anterior, [name]: undefined }));
    setMensaje('');
  }

  function limpiar() {
    setCampos(VACIO);
    setErrores({});
    setMensaje('');
  }

  function enviar(evento) {
    evento.preventDefault();
    const { producto, errores } = validarProducto(campos);
    setErrores(errores);
    const primerError = Object.keys(errores)[0];

    if (primerError) {
      formulario.current.elements.namedItem(primerError).focus();
      return;
    }

    registrar(producto);
    limpiar();
    setMensaje('Producto registrado: ' + producto.descripcion + '.');
  }

  function atributoCampo(nombre) {
    return {
      id: nombre,
      name: nombre,
      value: campos[nombre],
      onChange: cambiar,
      required: true,
      'aria-invalid': Boolean(errores[nombre]),
      'aria-describedby': errores[nombre] ? nombre + '-error' : undefined,
    };
  }

  return (
    <Card className="panel" aria-labelledby="registro">
      <CardHeader><CardTitle id="registro" className="text-xl">Registrar producto</CardTitle></CardHeader>
      <CardContent>
        <form ref={formulario} onSubmit={enviar} noValidate className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="descripcion">Descripción</Label>
            <Input {...atributoCampo('descripcion')} placeholder="Ej. Agua mineral" maxLength={80} autoComplete="off" />
            <ErrorCampo nombre="descripcion" errores={errores} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="precio">Precio (S/)</Label>
            <Input {...atributoCampo('precio')} inputMode="decimal" placeholder="Ej. 3.50" maxLength={10} autoComplete="off" />
            <ErrorCampo nombre="precio" errores={errores} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="categoria">Categoría</Label>
            <select {...atributoCampo('categoria')} className="campo-categoria">
              <option value="">Selecciona una categoría</option>
              {CATEGORIAS.map(categoria => <option key={categoria}>{categoria}</option>)}
            </select>
            <ErrorCampo nombre="categoria" errores={errores} />
          </div>
          <div className="grid gap-2 pt-1 sm:grid-cols-[1fr_auto]">
            <Button type="submit">Registrar producto</Button>
            <Button type="button" variant="outline" onClick={limpiar}>Limpiar</Button>
          </div>
          {mensaje && <p role="status" className="rounded-lg bg-[#e7f1e7] px-3 py-2.5 text-sm font-medium text-[#244635]">{mensaje}</p>}
        </form>
      </CardContent>
    </Card>
  );
}

function ErrorCampo({ nombre, errores }) {
  if (!errores[nombre]) return null;
  return <p id={nombre + '-error'} role="alert" className="text-xs leading-snug font-medium text-[#a02938]">{errores[nombre]}</p>;
}
