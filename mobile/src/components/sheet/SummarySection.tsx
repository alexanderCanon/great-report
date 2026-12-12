import { StyleSheet, Text, TextInput, View } from 'react-native';

import type { OrderForm } from '../../hooks/useOrderForm';
import { colors } from '../../theme/colors';
import { formatMoney } from '../../utils/calc';
import { Cell, Row, useCellBorder, useSheetTheme } from './Cell';

interface SummarySectionProps {
  form: OrderForm;
  obsBasis?: number;
  obsLabel?: string;
  obsPlaceholder?: string;
}

/** Observaciones / Recomendaciones | Panel de totales (Repuestos, Mano de obra, Total general). */
export function SummarySection({
  form,
  obsBasis = 200,
  obsLabel = 'OBSERVACIONES',
  obsPlaceholder = 'Ingrese observaciones relevantes...',
}: SummarySectionProps) {
  const t = useSheetTheme();
  const border = useCellBorder();
  const { totals, order, setField } = form;

  const rows = [
    { label: 'REPUESTOS', value: totals.repuestos, big: false },
    { label: 'MANO DE OBRA', value: totals.manoObra, big: false },
    { label: 'TOTAL GENERAL', value: totals.general, big: true },
  ];

  return (
    <Row>
      <Cell basis={obsBasis} grow={1.4}>
        <View style={[styles.obsLabel, { backgroundColor: t.obsLabel.bg }]}>
          <Text style={[styles.obsLabelText, { color: t.obsLabel.fg }]}>{obsLabel}</Text>
        </View>
        <TextInput
          style={styles.obsInput}
          value={order.observaciones}
          onChangeText={(v) => setField('observaciones', v)}
          placeholder={obsPlaceholder}
          placeholderTextColor="#8A8A8A"
          multiline
          textAlignVertical="top"
        />
      </Cell>

      <View style={styles.totals}>
        {rows.map((row, i) => (
          <View key={row.label} style={styles.totalRow}>
            <View style={[border, styles.totalLabel, { backgroundColor: t.totals[i].bg }]}>
              <Text style={[styles.totalLabelText, { color: t.totals[i].fg }]}>{row.label}</Text>
            </View>
            <View style={[border, styles.totalValue, t.money === 'inline' && styles.inline]}>
              <Text style={[styles.q, row.big && styles.qBig]}>Q</Text>
              <Text style={[styles.amount, row.big && styles.amountBig, { color: t.totalsValue[i] }]}>
                {formatMoney(row.value)}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </Row>
  );
}

const styles = StyleSheet.create({
  obsLabel: { paddingHorizontal: 10, paddingVertical: 8 },
  obsLabelText: { fontSize: 11, fontWeight: '900', letterSpacing: 0.8 },
  obsInput: { minHeight: 110, paddingHorizontal: 10, paddingVertical: 8, fontSize: 15, color: colors.ink },
  totals: { flexGrow: 1, flexBasis: 230 },
  totalRow: { flexDirection: 'row', flex: 1, minHeight: 50 },
  totalLabel: { width: 120, justifyContent: 'center', paddingHorizontal: 10 },
  totalLabelText: { fontSize: 11, fontWeight: '900', letterSpacing: 0.6 },
  totalValue: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    backgroundColor: colors.paper,
  },
  inline: { justifyContent: 'flex-end', gap: 8 },
  q: { fontSize: 14, fontWeight: '800', color: colors.ink },
  qBig: { fontSize: 16 },
  amount: { fontSize: 18, fontWeight: '800' },
  amountBig: { fontSize: 21 },
});
