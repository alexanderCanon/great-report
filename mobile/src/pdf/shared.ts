import type { LineItem } from '../types/order';
import { formatMoney, isFilledItem, lineTotal } from '../utils/calc';
import { escapeHtml } from '../utils/format';

/*
 * Utilidades comunes de las plantillas HTML → PDF (expo-print).
 * Cada fila de la hoja es una <table> independiente con anchos en %, medidos sobre los diseños
 * de /assets, para que cada fila tenga sus propias columnas igual que en las imágenes.
 */

/** Escapa y convierte saltos de línea a <br>. */
export const t = (value: string) => escapeHtml(value).replace(/\n/g, '<br>');

/** <colgroup> a partir de porcentajes. */
export const cols = (...widths: number[]) =>
  `<colgroup>${widths.map((w) => `<col style="width:${w}%">`).join('')}</colgroup>`;

/** Filas de ítems con datos (las vacías no se imprimen, igual que en los diseños). */
export function itemRowsHtml(items: LineItem[]): string {
  return items
    .filter(isFilledItem)
    .map(
      (it) => `
      <tr class="item">
        <td class="c">${t(it.cantidad)}</td>
        <td class="desc">${t(it.descripcion)}</td>
        <td class="c">${t(it.precio)}</td>
        <td class="r">${formatMoney(lineTotal(it))}</td>
      </tr>`,
    )
    .join('');
}

/** CSS base compartido por ambas plantillas. */
export const BASE_CSS = `
  @page { size: letter portrait; margin: 0.35in 0.4in; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    color: #1A1A1A;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .sheet { width: 100%; }
  table { width: 100%; border-collapse: collapse; table-layout: fixed; page-break-inside: avoid; }
  tr { page-break-inside: avoid; }
  td { vertical-align: middle; overflow: hidden; word-wrap: break-word; }
  .c { text-align: center; }
  .r { text-align: right; }
  .lbl { font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; white-space: nowrap; }
  .logo { text-align: center; }
  .logo img { max-width: 88%; max-height: 62pt; object-fit: contain; }
`;

export function htmlDocument(css: string, body: string): string {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
  <style>${BASE_CSS}${css}</style>
</head>
<body><div class="sheet">${body}</div></body>
</html>`;
}
