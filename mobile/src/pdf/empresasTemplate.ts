import type { OrderData, OrderTotals } from '../types/order';
import { formatMoney } from '../utils/calc';
import { formatDate } from '../utils/format';
import { FIRMA_DATA_URI } from './firma';
import { LOGO_DATA_URI } from './logo';
import { cols, htmlDocument, itemRowsHtml, t } from './shared';

/*
 * Plantilla PDF "Empresas" — réplica de assets/empresas.jpg.
 * Estilo monocromático: líneas negras, etiquetas en gris claro o negro, sin fondos de color.
 */

const L = '1.5px solid #1A1A1A';
const THICK = '3px solid #1A1A1A';

const CSS = `
  .sheet { border: 1px solid #8C8C8C; border-radius: 3px; overflow: hidden; }
  td { border-right: ${L}; border-bottom: ${L}; padding: 0 6pt; font-size: 10pt; height: 24pt; }
  td:last-child { border-right: 0; }
  .sheet > table:last-child td { border-bottom: 0; }

  .gray { color: #9A9A9A; }
  .lbl { font-size: 7pt; }
  .lbl.ink { color: #1A1A1A; font-weight: 900; }

  /* Encabezado */
  .hdr td { height: 19pt; }
  .hdr .logo { border-right: 3px solid #1A1A1A; padding: 4pt; }
  .hdr .title {
    text-align: center; font-size: 17pt; font-weight: 900; letter-spacing: 0.14em; line-height: 1.3;
  }
  .hdr .lbl { font-size: 7.5pt; letter-spacing: 0.1em; }
  .info-end td { border-bottom: ${THICK}; }

  /* Tabla de ítems */
  .th td { height: 20pt; text-align: center; font-size: 7.5pt; letter-spacing: 0.12em; }
  .section td {
    height: 18pt; text-align: center; font-size: 7.5pt; font-weight: 900; font-style: italic;
    letter-spacing: 0.16em; color: #9A9A9A;
  }
  .item td { height: 21pt; }
  .item .desc { padding-left: 6pt; }
  .subtotal td { border-right: 0; border-top: ${THICK}; height: 18pt; }
  .subtotal .st-lbl { text-align: center; font-size: 7.5pt; font-weight: 900; letter-spacing: 0.1em; color: #9A9A9A; }
  .money { display: flex; justify-content: space-between; align-items: baseline; }
  .subtotal .money { color: #9A9A9A; font-weight: 800; font-size: 10pt; }
  .subtotal .q { font-size: 7.5pt; }

  /* Resumen */
  .summary { border-top: ${THICK}; }
  .summary td { height: 26pt; }
  .obs { vertical-align: top; padding: 6pt 8pt; }
  .obs .lbl { display: block; margin-bottom: 6pt; }
  .obs .txt { font-size: 9.5pt; line-height: 1.35; }
  .tot-lbl { font-size: 7.5pt; }
  .tot .money { font-weight: 800; font-size: 12pt; }
  .tot .q { font-size: 8pt; font-weight: 800; }
  .tot.big .money { font-size: 13pt; color: #5C6470; }

  /* Firmas */
  .sign td { height: 72pt; vertical-align: bottom; text-align: center; padding-bottom: 8pt; }
  .sign .firma-cell { vertical-align: middle; padding: 4pt 10pt; }
  .sign .firma-img { max-width: 82%; max-height: 64pt; object-fit: contain; display: block; margin: 0 auto; }
  .sign .line { width: 65%; margin: 0 auto 6pt; border-top: 1.5px solid #1A1A1A; }
  .sign .lbl { font-size: 8pt; letter-spacing: 0.16em; color: #1A1A1A; font-weight: 700; }
`;

const money = (value: number) => `<div class="money"><span class="q">Q</span><span>${formatMoney(value)}</span></div>`;

export function empresasHtml(order: OrderData, totals: OrderTotals): string {
  const body = `
  <table class="hdr">
    ${cols(17.5, 55.5, 10.4, 16.6)}
    <tr>
      <td class="logo" rowspan="3"><img src="${LOGO_DATA_URI}" alt="Logo" /></td>
      <td class="title" rowspan="3">ORDEN DE SERVICIO<br>Y REPARACIÓN</td>
      <td class="lbl gray">Orden #</td><td>${t(order.orden)}</td>
    </tr>
    <tr><td class="lbl gray">Fecha</td><td>${formatDate(order.fecha)}</td></tr>
    <tr><td class="lbl gray">Encargado</td><td>${t(order.encargado)}</td></tr>
  </table>

  <table>
    ${cols(8.8, 41.2, 9.8, 40.2)}
    <tr>
      <td class="lbl ink">Empresa</td><td>${t(order.nombre)}</td>
      <td class="lbl ink">Dirección</td><td>${t(order.direccion)}</td>
    </tr>
  </table>

  <table class="info-end">
    ${cols(7.3, 12.6, 6.1, 9.2, 6.8, 10, 5.2, 5.8, 9.4, 12.8, 4.4, 10.4)}
    <tr>
      <td class="lbl ink">Marca</td><td>${t(order.marca)}</td>
      <td class="lbl ink">Línea</td><td>${t(order.linea)}</td>
      <td class="lbl ink">Placa</td><td>${t(order.placa)}</td>
      <td class="lbl ink">Año</td><td>${t(order.anio)}</td>
      <td class="lbl ink">Teléfono</td><td>${t(order.telefono)}</td>
      <td class="lbl ink">Km</td><td>${t(order.km)}</td>
    </tr>
  </table>

  <table>
    ${cols(9.7, 61.8, 15.6, 12.9)}
    <tr class="th lbl gray"><td>Cantidad</td><td>Descripción</td><td>Precio U.</td><td>Total</td></tr>
    <tr class="section"><td colspan="4">REPUESTOS</td></tr>
    ${itemRowsHtml(order.repuestos)}
    <tr class="subtotal"><td colspan="2"></td><td class="st-lbl">SUB TOTAL</td><td>${money(totals.repuestos)}</td></tr>
    <tr class="section"><td colspan="4">MANO DE OBRA</td></tr>
    ${itemRowsHtml(order.manoObra)}
    <tr class="subtotal"><td colspan="2"></td><td class="st-lbl">SUB TOTAL</td><td>${money(totals.manoObra)}</td></tr>
  </table>

  <table class="summary">
    ${cols(51.3, 14.6, 34.1)}
    <tr>
      <td class="obs" rowspan="3"><span class="lbl gray">Observaciones</span><div class="txt">${t(order.observaciones)}</div></td>
      <td class="lbl tot-lbl gray">Repuestos</td><td class="tot">${money(totals.repuestos)}</td>
    </tr>
    <tr><td class="lbl tot-lbl ink">Mano de obra</td><td class="tot">${money(totals.manoObra)}</td></tr>
    <tr><td class="lbl tot-lbl gray">Total general</td><td class="tot big">${money(totals.general)}</td></tr>
  </table>

  <table class="sign">
    ${cols(50, 50)}
    <tr>
      <td class="firma-cell"><img class="firma-img" src="${FIRMA_DATA_URI}" alt="Firma Jefe de Taller" /></td>
      <td><div class="line"></div><span class="lbl">Autorización</span></td>
    </tr>
  </table>`;

  return htmlDocument(CSS, body);
}
