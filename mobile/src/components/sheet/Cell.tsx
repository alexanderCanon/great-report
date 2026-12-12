import { createContext, useContext, type ReactNode } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type KeyboardTypeOptions,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { colors } from '../../theme/colors';
import type { SheetTheme } from '../../theme/sheetThemes';

/*
 * Sistema de "celdas" de la hoja.
 * Cada celda dibuja solo su borde derecho e inferior; la hoja dibuja el superior e izquierdo.
 * Así las filas pueden hacer wrap en pantallas angostas sin romper la cuadrícula.
 */

const ThemeContext = createContext<SheetTheme | null>(null);

export function useSheetTheme(): SheetTheme {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error('useSheetTheme debe usarse dentro de <Sheet>');
  return theme;
}

export function useCellBorder(): ViewStyle {
  const t = useSheetTheme();
  return { borderRightWidth: t.line, borderBottomWidth: t.line, borderColor: t.lineColor };
}

export function Sheet({ theme, children }: { theme: SheetTheme; children: ReactNode }) {
  return (
    <ThemeContext.Provider value={theme}>
      <View
        style={[
          styles.sheet,
          { borderTopWidth: theme.line, borderLeftWidth: theme.line, borderColor: theme.lineColor },
        ]}
      >
        {children}
      </View>
    </ThemeContext.Provider>
  );
}

export function Row({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.row, style]}>{children}</View>;
}

/** Celda vacía con borde, para contenido libre. */
export function Cell({
  children,
  basis = 0,
  grow = 1,
  style,
}: {
  children?: ReactNode;
  basis?: number | `${number}%`;
  grow?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const border = useCellBorder();
  return <View style={[border, { flexBasis: basis, flexGrow: grow }, style]}>{children}</View>;
}

export type LabelTone = 'meta' | 'info';

interface FieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  tone?: LabelTone;
  basis?: number | `${number}%`;
  grow?: number;
  labelWidth?: number;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}

/** Celda etiqueta + valor editable (p. ej. "MARCA | Suzuki"). */
export function Field({
  label,
  value,
  onChangeText,
  tone = 'info',
  basis = 140,
  grow = 1,
  labelWidth,
  placeholder,
  keyboardType,
  autoCapitalize = 'sentences',
}: FieldProps) {
  const t = useSheetTheme();
  const swatch = tone === 'meta' ? t.metaLabel : t.infoLabel;
  return (
    <Cell basis={basis} grow={grow} style={styles.field}>
      <View
        style={[
          styles.label,
          { backgroundColor: swatch.bg, borderRightWidth: t.line, borderColor: t.lineColor },
          labelWidth ? { width: labelWidth } : null,
        ]}
      >
        <Text style={[styles.labelText, { color: swatch.fg }]} numberOfLines={2}>
          {label}
        </Text>
      </View>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#B5B5B5"
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
      />
    </Cell>
  );
}

/** Texto de etiqueta reutilizable con el estilo de la hoja. */
export function SheetLabel({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.labelText, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: colors.paper,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  field: {
    flexDirection: 'row',
    minHeight: 44,
  },
  label: {
    justifyContent: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  labelText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  input: {
    flex: 1,
    minWidth: 60,
    paddingHorizontal: 8,
    paddingVertical: 8,
    fontSize: 15,
    color: colors.ink,
  },
});
