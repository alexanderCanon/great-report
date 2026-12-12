import { File, Paths } from 'expo-file-system';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Platform } from 'react-native';

import type { FormVariant, OrderData, OrderTotals } from '../types/order';
import { formatDateIso, slugify } from '../utils/format';
import { clientesHtml } from './clientesTemplate';
import { empresasHtml } from './empresasTemplate';

function buildFileName(variant: FormVariant, order: OrderData): string {
  const kind = variant === 'empresas' ? 'Empresas' : 'Clientes';
  const ref = slugify(variant === 'empresas' ? order.orden || order.nombre : order.nombre);
  const date = formatDateIso(order.fecha);
  return ref ? `Orden_${kind}_${ref}_${date}.pdf` : `Orden_${kind}_${date}.pdf`;
}

/**
 * Genera el PDF (tamaño carta, vertical) y abre el diálogo nativo para compartirlo o guardarlo.
 * En web abre el diálogo de impresión del navegador.
 */
export async function exportOrderPdf(variant: FormVariant, order: OrderData, totals: OrderTotals): Promise<void> {
  const html = variant === 'empresas' ? empresasHtml(order, totals) : clientesHtml(order, totals);

  if (Platform.OS === 'web') {
    await Print.printAsync({ html });
    return;
  }

  // US Letter a 72 PPI = 612 x 792
  const { uri } = await Print.printToFileAsync({
    html,
    width: 612,
    height: 792,
  });

  // Renombrar en caché para que el archivo compartido tenga un nombre legible.
  let shareUri = uri;
  try {
    const file = new File(uri);
    const target = new File(Paths.cache, buildFileName(variant, order));
    await file.move(target, { overwrite: true });
    shareUri = target.uri;
  } catch {
    // Si falla el renombrado, compartimos el URI original generado por expo-print.
  }

  const canShare = await Sharing.isAvailableAsync();
  if (!canShare) {
    throw new Error('Compartir archivos no está disponible en este dispositivo.');
  }

  await Sharing.shareAsync(shareUri, {
    mimeType: 'application/pdf',
    UTI: 'com.adobe.pdf',
    dialogTitle: 'Exportar orden en PDF',
  });
}
