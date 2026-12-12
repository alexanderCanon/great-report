import { FOOTER_CLOSING, FOOTER_MESSAGE } from '../constants/business';
import type { OrderData, OrderTotals } from '../types/order';
import { formatMoney } from '../utils/calc';
import { formatDate } from '../utils/format';
import { LOGO_DATA_URI } from './logo';
import { cols, htmlDocument, itemRowsHtml, t } from './shared';

/*
 * Plantilla PDF "Clientes" — réplica de assets/clientes.jpg (y app.js).
 * Paleta corporativa: amarillo, naranja, rojo y grises metálicos.
 */

const L = '1.2px solid #2C2C2C';
const BLIGHT = '0.8px solid #C8CDD4';

const CSS = `
  .sheet { border: 2px solid #2C2C2C; overflow: hidden; }
  td { border-right: ${L}; border-bottom: ${L}; padding: 0 6pt; font-size: 9pt; height: 22pt; }
  td:last-child { border-right: 0; }
  .sheet > table:last-child td { border-bottom: 0; }

  .lbl { font-size: 6.5pt; letter-spacing: 0.05em; }
  .bg-yellow { background: #F5C518; color: #1A1A1A; }
  .bg-orange { background: #E07B2A; color: #FFFFFF; }
  .bg-silver { background: #7A8694; color: #FFFFFF; }
  .bg-silver-dark { background: #5C6470; color: #FFFFFF; }
  .bg-silver-light { background: #B0B8C4; color: #FFFFFF; }
  .bg-red { background: #C0392B; color: #FFFFFF; }

  /* Encabezado */
  .hdr td { height: 23pt; }
  .hdr .logo { background: #FFFFFF; padding: 5pt; }
  .hdr .title {
    background: #F5C518; color: #1A1A1A; text-align: center;
    font-weight: 900; line-height: 1.45;
  }
  .hdr .title .main { font-size: 14pt; display: block; }
  .hdr .title .sub { font-size: 11pt; display: block; margin-top: 2pt; }

  /* Tabla de ítems */
  .th td { height: 21pt; text-align: center; font-size: 7.5pt; font-weight: 800; letter-spacing: 0.06em; }
  .section td {
    height: 16pt; text-align: center; font-size: 7pt; font-weight: 800; font-style: italic;
    letter-spacing: 0.08em;
  }
  .item td { height: 20pt; border-right: ${BLIGHT}; border-bottom: ${BLIGHT}; font-size: 8.5pt; }
  .item:nth-child(even) td { background: #F7F8FA; }
  .item .desc { padding-left: 6pt; }
  .subtotal td { height: 19pt; border-right: 0; font-weight: 800; }
  .subtotal .st-lbl { border-left: ${L}; text-align: center; font-size: 7.5pt; letter-spacing: 0.06em; }
  .subtotal .st-val { text-align: right; font-size: 9.5pt; white-space: nowrap; }

  /* Resumen */
  .summary td { height: 28pt; }
  .obs-cell { vertical-align: top; padding: 0; }
  .obs-hdr {
    background: #C0392B; color: #FFFFFF; padding: 4pt 7pt;
    font-size: 7pt; font-weight: 800; letter-spacing: 0.06em;
    border-bottom: ${L};
  }
  .obs-body { padding: 6pt 7pt; font-size: 8.5pt; line-height: 1.35; min-height: 60pt; }
  .tot-val { text-align: right; font-weight: 800; font-size: 10pt; white-space: nowrap; }
  .tot-val.big { font-size: 12pt; }

  /* Pie de página */
  .footer td {
    background: #F5C518; color: #1A1A1A; text-align: center;
    font-size: 9pt; font-weight: 800; padding: 8pt 10pt; line-height: 1.45;
    height: auto;
  }
`;

const moneyInline = (value: number) => {
  const formatted = formatMoney(value);
  return formatted ? `Q&nbsp;&nbsp;${formatted}` : 'Q';
};

export function clientesHtml(order: OrderData, totals: OrderTotals): string {
  const body = `
  <table class="hdr">
    ${cols(19.4, 54.0, 13.3, 13.3)}
    <tr>
      <td class="logo" rowspan="3"><img src="${LOGO_DATA_URI}" alt="Logo" /></td>
      <td class="title" rowspan="3">
        <span class="main">ORDEN DE SERVICIO</span>
        <span class="sub">Y REPARACIÓN</span>
      </td>
      <td class="lbl bg-silver">Fecha</td><td>${formatDate(order.fecha)}</td>
    </tr>
    <tr><td class="lbl bg-silver">Encargado</td><td>${t(order.encargado)}</td></tr>
    <tr><td class="lbl bg-silver">Teléfono</td><td>${t(order.telefono)}</td></tr>
  </table>

  <table>
    ${cols(9.2, 40.8, 11.2, 38.8)}
    <tr>
      <td class="lbl bg-yellow">Cliente</td><td>${t(order.nombre)}</td>
      <td class="lbl bg-yellow">Dirección</td><td>${t(order.direccion)}</td>
    </tr>
  </table>

  <table>
    ${cols(7.2, 19.3, 5.6, 17.9, 5.6, 17.9, 4.6, 21.9)}
    <tr>
      <td class="lbl bg-yellow">Marca</td><td>${t(order.marca)}</td>
      <td class="lbl bg-yellow">Línea</td><td>${t(order.linea)}</td>
      <td class="lbl bg-yellow">Placa</td><td>${t(order.placa)}</td>
      <td class="lbl bg-yellow">Año</td><td>${t(order.anio)}</td>
    </tr>
  </table>

  <table>
    ${cols(19.4, 30.6, 15.3, 34.7)}
    <tr>
      <td class="lbl bg-yellow">Kilometraje actual</td><td>${t(order.km)}</td>
      <td class="lbl bg-yellow">Prox. servicio</td><td>${t(order.proxServicio)}</td>
    </tr>
  </table>

  <table>
    ${cols(10.2, 61.2, 15.3, 13.3)}
    <tr class="th bg-orange"><td>CANTIDAD</td><td>DESCRIPCIÓN</td><td>PRECIO U.</td><td>TOTAL</td></tr>
    <tr class="section bg-silver-light"><td colspan="4">REPUESTOS</td></tr>
    ${itemRowsHtml(order.repuestos)}
    <tr class="subtotal bg-red">
      <td colspan="2"></td>
      <td class="st-lbl">SUB TOTAL</td>
      <td class="st-val">${moneyInline(totals.repuestos)}</td>
    </tr>
    <tr class="section bg-silver-light"><td colspan="4">MANO DE OBRA</td></tr>
    ${itemRowsHtml(order.manoObra)}
    <tr class="subtotal bg-red">
      <td colspan="2"></td>
      <td class="st-lbl">SUB TOTAL</td>
      <td class="st-val">${moneyInline(totals.manoObra)}</td>
    </tr>
  </table>

  <table class="summary">
    ${cols(66.8, 17.4, 15.8)}
    <tr>
      <td class="obs-cell" rowspan="3">
        <div class="obs-hdr">RECOMENDACIONES</div>
        <div class="obs-body">${t(order.observaciones)}</div>
      </td>
      <td class="lbl bg-orange">Repuestos</td>
      <td class="tot-val">${moneyInline(totals.repuestos)}</td>
    </tr>
    <tr>
      <td class="lbl bg-yellow">Mano de obra</td>
      <td class="tot-val">${moneyInline(totals.manoObra)}</td>
    </tr>
    <tr>
      <td class="lbl bg-silver-dark">Total general</td>
      <td class="tot-val big">${moneyInline(totals.general)}</td>
    </tr>
  </table>

  <table class="footer">
    <tr>
      <td>${t(FOOTER_MESSAGE)}<br>${t(FOOTER_CLOSING)}</td>
    </tr>
  </table>`;

  return htmlDocument(CSS, body);
}
