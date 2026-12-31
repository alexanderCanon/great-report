import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';
import type { FormVariant } from '../types/order';

interface ToolbarProps {
  variant: FormVariant;
  onSelectVariant: (variant: FormVariant) => void;
  onExportPdf: () => void;
  onClear: () => void;
  exporting: boolean;
}

const OPTIONS: { id: FormVariant; label: string }[] = [
  { id: 'empresas', label: 'Empresas' },
  { id: 'clientes', label: 'Clientes' },
];

/** Selector de formulario (Empresas / Clientes) y acciones principales. */
export function Toolbar({ variant, onSelectVariant, onExportPdf, onClear, exporting }: ToolbarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.segmented} accessibilityRole="tablist">
        {OPTIONS.map((opt) => {
          const active = variant === opt.id;
          return (
            <Pressable
              key={opt.id}
              onPress={() => onSelectVariant(opt.id)}
              style={[styles.segment, active && styles.segmentActive]}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
            >
              <Text style={[styles.segmentText, active && styles.segmentTextActive]}>{opt.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={onExportPdf}
          disabled={exporting}
          style={({ pressed }) => [styles.btn, styles.btnPdf, (pressed || exporting) && styles.btnPressed]}
          accessibilityRole="button"
        >
          {exporting ? (
            <ActivityIndicator size="small" color={colors.ink} />
          ) : (
            <Text style={styles.btnPdfText}>⬇ Generar PDF</Text>
          )}
        </Pressable>

        <Pressable
          onPress={onClear}
          disabled={exporting}
          style={({ pressed }) => [styles.btn, styles.btnClear, pressed && styles.btnPressed]}
          accessibilityRole="button"
        >
          <Text style={styles.btnClearText}>✕ Limpiar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.ink,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 10,
  },
  segmented: {
    flexDirection: 'row',
    backgroundColor: '#2E3136',
    borderRadius: 8,
    padding: 3,
    gap: 4,
  },
  segment: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 6,
    alignItems: 'center',
  },
  segmentActive: {
    backgroundColor: colors.yellow,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: '#D4D8DE',
  },
  segmentTextActive: {
    color: colors.ink,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 6,
    minHeight: 42,
  },
  btnPressed: {
    opacity: 0.78,
  },
  btnPdf: {
    flex: 1,
    backgroundColor: colors.yellow,
  },
  btnPdfText: {
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    color: colors.ink,
  },
  btnClear: {
    backgroundColor: '#4A4F57',
  },
  btnClearText: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: colors.paper,
  },
});
