import type { ColorValue } from 'react-native';

import { colors } from './colors';

interface Swatch {
  bg: ColorValue;
  fg: ColorValue;
}

/**
 * Tema visual de la hoja. Cada variante (Empresas / Clientes) define sus colores
 * para replicar los diseños de /assets/empresas.jpg y /assets/clientes.jpg.
 */
export interface SheetTheme {
  line: number;
  lineColor: ColorValue;
  title: Swatch & { letterSpacing: number };
  metaLabel: Swatch;
  infoLabel: Swatch;
  tableHeader: Swatch;
  sectionLabel: Swatch;
  subtotal: Swatch & { value: ColorValue };
  obsLabel: Swatch;
  totals: [Swatch, Swatch, Swatch];
  totalsValue: [ColorValue, ColorValue, ColorValue];
  /** 'split': "Q ....... 95.00" (Empresas) · 'inline': "Q 95.00" alineado a la derecha (Clientes). */
  money: 'split' | 'inline';
}

/** Diseño "Empresas": monocromático, etiquetas en gris o negro sobre blanco. */
export const empresasTheme: SheetTheme = {
  line: 1.5,
  lineColor: colors.ink,
  title: { bg: colors.paper, fg: colors.ink, letterSpacing: 2 },
  metaLabel: { bg: colors.paper, fg: colors.muted },
  infoLabel: { bg: colors.paper, fg: colors.ink },
  tableHeader: { bg: colors.paper, fg: colors.muted },
  sectionLabel: { bg: colors.paper, fg: colors.muted },
  subtotal: { bg: colors.paper, fg: colors.muted, value: colors.muted },
  obsLabel: { bg: colors.paper, fg: colors.muted },
  totals: [
    { bg: colors.paper, fg: colors.muted },
    { bg: colors.paper, fg: colors.ink },
    { bg: colors.paper, fg: colors.muted },
  ],
  totalsValue: [colors.ink, colors.ink, colors.silverDark],
  money: 'split',
};

/** Diseño "Clientes": colores corporativos amarillo / naranja / rojo / gris. */
export const clientesTheme: SheetTheme = {
  line: 1.5,
  lineColor: colors.border,
  title: { bg: colors.yellow, fg: colors.ink, letterSpacing: 0.5 },
  metaLabel: { bg: colors.silver, fg: colors.paper },
  infoLabel: { bg: colors.yellow, fg: colors.ink },
  tableHeader: { bg: colors.orange, fg: colors.paper },
  sectionLabel: { bg: colors.silverLight, fg: colors.paper },
  subtotal: { bg: colors.red, fg: colors.paper, value: colors.paper },
  obsLabel: { bg: colors.red, fg: colors.paper },
  totals: [
    { bg: colors.orange, fg: colors.paper },
    { bg: colors.yellow, fg: colors.ink },
    { bg: colors.silverDark, fg: colors.paper },
  ],
  totalsValue: [colors.ink, colors.ink, colors.ink],
  money: 'inline',
};
