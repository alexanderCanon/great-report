import { useCallback, useMemo, useState } from 'react';

import type { ItemSection, LineItem, OrderData, OrderTextField } from '../types/order';
import { computeTotals } from '../utils/calc';

let idSeq = 0;
const newItem = (): LineItem => ({
  id: `item-${Date.now()}-${idSeq++}`,
  cantidad: '',
  descripcion: '',
  precio: '',
});

const INITIAL_ROWS = 1;

function createEmptyOrder(): OrderData {
  return {
    orden: '',
    fecha: new Date(),
    encargado: '',
    telefono: '',
    nombre: '',
    direccion: '',
    marca: '',
    linea: '',
    placa: '',
    anio: '',
    km: '',
    proxServicio: '',
    repuestos: Array.from({ length: INITIAL_ROWS }, newItem),
    manoObra: Array.from({ length: INITIAL_ROWS }, newItem),
    observaciones: '',
  };
}

/**
 * Estado en memoria de una orden. Sin persistencia: al cerrar la app se pierde todo.
 */
export function useOrderForm() {
  const [order, setOrder] = useState<OrderData>(createEmptyOrder);

  const setField = useCallback((field: OrderTextField, value: string) => {
    setOrder((prev) => ({ ...prev, [field]: value }));
  }, []);

  const setFecha = useCallback((fecha: Date) => {
    setOrder((prev) => ({ ...prev, fecha }));
  }, []);

  const addItem = useCallback((section: ItemSection) => {
    setOrder((prev) => ({ ...prev, [section]: [...prev[section], newItem()] }));
  }, []);

  const removeItem = useCallback((section: ItemSection, id: string) => {
    setOrder((prev) => ({ ...prev, [section]: prev[section].filter((it) => it.id !== id) }));
  }, []);

  const updateItem = useCallback(
    (section: ItemSection, id: string, patch: Partial<Omit<LineItem, 'id'>>) => {
      setOrder((prev) => ({
        ...prev,
        [section]: prev[section].map((it) => (it.id === id ? { ...it, ...patch } : it)),
      }));
    },
    [],
  );

  const reset = useCallback(() => setOrder(createEmptyOrder()), []);

  const totals = useMemo(() => computeTotals(order), [order]);

  return { order, totals, setField, setFecha, addItem, removeItem, updateItem, reset };
}

export type OrderForm = ReturnType<typeof useOrderForm>;
