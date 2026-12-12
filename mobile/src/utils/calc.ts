import type { LineItem, OrderData, OrderTotals } from '../types/order';

/** Convierte texto a número aceptando coma o punto decimal. Vacío o inválido → 0. */
export function toNumber(value: string): number {
  const n = parseFloat(value.replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
}

export function lineTotal(item: LineItem): number {
  return toNumber(item.cantidad) * toNumber(item.precio);
}

export function sectionTotal(items: LineItem[]): number {
  return items.reduce((sum, item) => sum + lineTotal(item), 0);
}

export function computeTotals(order: OrderData): OrderTotals {
  const repuestos = sectionTotal(order.repuestos);
  const manoObra = sectionTotal(order.manoObra);
  return { repuestos, manoObra, general: repuestos + manoObra };
}

/** Igual que la versión web: los montos en cero se muestran vacíos. */
export function formatMoney(value: number): string {
  return value > 0 ? value.toFixed(2) : '';
}

/** Una fila cuenta para el PDF solo si tiene algún dato. */
export function isFilledItem(item: LineItem): boolean {
  return Boolean(item.cantidad.trim() || item.descripcion.trim() || item.precio.trim());
}
