/** Tipo de formulario disponible en la app. */
export type FormVariant = 'empresas' | 'clientes';

/** Fila de la tabla de Repuestos / Mano de obra. Los valores numéricos se guardan como texto tal cual se escriben. */
export interface LineItem {
  id: string;
  cantidad: string;
  descripcion: string;
  precio: string;
}

export type ItemSection = 'repuestos' | 'manoObra';

/**
 * Modelo único de la orden. Cada variante usa el subconjunto de campos que aparece en su diseño:
 * - Empresas: orden, fecha, encargado, nombre (empresa), dirección, marca, línea, placa, año, teléfono, km.
 * - Clientes: fecha, encargado, teléfono, nombre (cliente), dirección, marca, línea, placa, año, km, próximo servicio.
 */
export interface OrderData {
  orden: string;
  fecha: Date;
  encargado: string;
  telefono: string;
  nombre: string;
  direccion: string;
  marca: string;
  linea: string;
  placa: string;
  anio: string;
  km: string;
  proxServicio: string;
  repuestos: LineItem[];
  manoObra: LineItem[];
  observaciones: string;
}

export type OrderTextField = {
  [K in keyof OrderData]: OrderData[K] extends string ? K : never;
}[keyof OrderData];

export interface OrderTotals {
  repuestos: number;
  manoObra: number;
  general: number;
}
