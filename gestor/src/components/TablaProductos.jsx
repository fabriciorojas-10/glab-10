import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const moneda = new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' });

export function TablaProductos({ productos }) {
  return (
    <Card className="panel min-w-0" aria-labelledby="catalogo">
      <CardHeader><CardTitle id="catalogo" className="text-xl">Productos registrados</CardTitle></CardHeader>
      <CardContent className="px-0 pb-2">
        <Table aria-label="Productos registrados">
          <TableHeader className="bg-[#eff3ed]">
            <TableRow>
              <TableHead scope="col" className="pl-4 sm:pl-6">Código</TableHead>
              <TableHead scope="col">Descripción</TableHead>
              <TableHead scope="col">Categoría</TableHead>
              <TableHead scope="col" className="pr-4 text-right sm:pr-6">Precio</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {productos.map(({ codigo, descripcion, categoria, precio }) => (
              <TableRow key={codigo} className="odd:bg-[#fdfdf8]">
                <TableCell className="pl-4 font-mono text-xs font-semibold text-[#536b5d] sm:pl-6">{codigo.toString().padStart(3, '0')}</TableCell>
                <TableCell className="min-w-26 max-w-56 whitespace-normal wrap-anywhere font-semibold">{descripcion}</TableCell>
                <TableCell><span className="categoria" data-categoria={categoria}>{categoria}</span></TableCell>
                <TableCell className="pr-4 text-right font-medium tabular-nums sm:pr-6">{moneda.format(precio)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
