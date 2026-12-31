import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../../theme/colors';
import { formatDate } from '../../utils/format';
import { Cell, useSheetTheme, type LabelTone } from './Cell';

interface DateFieldProps {
  label: string;
  value: Date;
  onChange: (date: Date) => void;
  tone?: LabelTone;
  basis?: number | `${number}%`;
  labelWidth?: number;
}

/** Celda de fecha: abre el selector nativo y muestra dd/mm/yyyy. */
export function DateField({ label, value, onChange, tone = 'meta', basis = 140, labelWidth }: DateFieldProps) {
  const t = useSheetTheme();
  const swatch = tone === 'meta' ? t.metaLabel : t.infoLabel;

  const openAndroid = () =>
    DateTimePickerAndroid.open({
      value,
      mode: 'date',
      onValueChange: (_event, date) => onChange(date),
    });

  return (
    <Cell basis={basis} style={styles.field}>
      <View
        style={[
          styles.label,
          { backgroundColor: swatch.bg, borderRightWidth: t.line, borderColor: t.lineColor },
          labelWidth ? { width: labelWidth } : null,
        ]}
      >
        <Text style={[styles.labelText, { color: swatch.fg }]}>{label}</Text>
      </View>

      {Platform.OS === 'ios' ? (
        <View style={styles.valueBox}>
          <DateTimePicker
            value={value}
            mode="date"
            display="compact"
            locale="es-GT"
            onValueChange={(_event, date) => onChange(date)}
          />
        </View>
      ) : (
        <Pressable
          style={styles.valueBox}
          onPress={Platform.OS === 'android' ? openAndroid : undefined}
          accessibilityRole="button"
          accessibilityLabel={`${label}: ${formatDate(value)}. Toca para cambiar`}
        >
          <Text style={styles.valueText}>{formatDate(value)}</Text>
          <Text style={styles.chevron}>⌄</Text>
        </Pressable>
      )}
    </Cell>
  );
}

const styles = StyleSheet.create({
  field: { flexDirection: 'row', minHeight: 44 },
  label: { justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 6 },
  labelText: { fontSize: 11, fontWeight: '800', letterSpacing: 0.6, textTransform: 'uppercase' },
  valueBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  valueText: { fontSize: 15, color: colors.ink },
  chevron: { fontSize: 18, color: colors.ink, marginTop: -6 },
});
