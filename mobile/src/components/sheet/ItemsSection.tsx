import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import type { OrderForm } from '../../hooks/useOrderForm';
import { colors } from '../../theme/colors';
import type { ItemSection } from '../../types/order';
import { formatMoney, lineTotal } from '../../utils/calc';
import { useCellBorder, useSheetTheme } from './Cell';

/** Anchos de columna en pantalla (la descripción ocupa el resto). */
const COL = { qty: 56, price: 76, total: 86 } as const;

export function ItemsTableHeader() {
  const t = useSheetTheme();
  const border = useCellBorder();
  const headerText = [styles.headerText, { color: t.tableHeader.fg }];
  return (
    <View style={[styles.row, { backgroundColor: t.tableHeader.bg }]}>
      <View style={[border, styles.headerCell, { width: COL.qty }]}>
        <Text style={headerText} numberOfLines={1} adjustsFontSizeToFit>
          CANTIDAD
        </Text>
      </View>
      <View style={[border, styles.headerCell, styles.flex]}>
        <Text style={headerText}>DESCRIPCIÓN</Text>
      </View>
      <View style={[border, styles.headerCell, { width: COL.price }]}>
        <Text style={headerText}>PRECIO U.</Text>
      </View>
      <View style={[border, styles.headerCell, { width: COL.total }]}>
        <Text style={headerText}>TOTAL</Text>
      </View>
    </View>
  );
}

interface ItemsSectionProps {
  form: OrderForm;
  section: ItemSection;
  title: string;
  addLabel: string;
  subtotal: number;
}

/** Bloque "REPUESTOS" o "MANO DE OBRA": etiqueta, filas editables y subtotal. */
export function ItemsSection({ form, section, title, addLabel, subtotal }: ItemsSectionProps) {
  const t = useSheetTheme();
  const border = useCellBorder();
  const items = form.order[section];

  return (
    <View>
      <View style={[border, styles.sectionLabel, { backgroundColor: t.sectionLabel.bg }]}>
        <Text style={[styles.sectionLabelText, { color: t.sectionLabel.fg }]}>{title}</Text>
      </View>

      {items.map((item) => (
        <View key={item.id} style={styles.row}>
          <View style={[border, { width: COL.qty }]}>
            <TextInput
              style={[styles.cellInput, styles.center]}
              value={item.cantidad}
              onChangeText={(cantidad) => form.updateItem(section, item.id, { cantidad })}
              keyboardType="decimal-pad"
              placeholder="0"
              placeholderTextColor="#B5B5B5"
            />
          </View>
          <View style={[border, styles.flex, styles.descCell]}>
            <TextInput
              style={[styles.cellInput, styles.flex]}
              value={item.descripcion}
              onChangeText={(descripcion) => form.updateItem(section, item.id, { descripcion })}
              placeholder="Descripción…"
              placeholderTextColor="#B5B5B5"
              multiline
            />
            <Pressable
              onPress={() => form.removeItem(section, item.id)}
              hitSlop={8}
              style={styles.removeBtn}
              accessibilityRole="button"
              accessibilityLabel={`Quitar fila de ${title.toLowerCase()}`}
            >
              <Text style={styles.removeText}>✕</Text>
            </Pressable>
          </View>
          <View style={[border, { width: COL.price }]}>
            <TextInput
              style={[styles.cellInput, styles.center]}
              value={item.precio}
              onChangeText={(precio) => form.updateItem(section, item.id, { precio })}
              keyboardType="decimal-pad"
              placeholder="0.00"
              placeholderTextColor="#B5B5B5"
            />
          </View>
          <View style={[border, styles.totalCell, { width: COL.total }]}>
            <Text style={styles.totalText}>{formatMoney(lineTotal(item))}</Text>
          </View>
        </View>
      ))}

      {/* Solo en pantalla: no aparece en el PDF */}
      <Pressable
        onPress={() => form.addItem(section)}
        style={({ pressed }) => [border, styles.addBtn, pressed && styles.addBtnPressed]}
        accessibilityRole="button"
      >
        <Text style={styles.addText}>+ {addLabel}</Text>
      </Pressable>

      <View style={[styles.row, { backgroundColor: t.subtotal.bg }]}>
        <View style={[border, styles.flex]} />
        <View style={[border, styles.subLabelCell, { width: COL.price }]}>
          <Text style={[styles.subLabel, { color: t.subtotal.fg }]}>SUB TOTAL</Text>
        </View>
        <View
          style={[border, styles.subValueCell, t.money === 'inline' && styles.inline, { width: COL.total }]}
        >
          <Text style={[styles.subQ, { color: t.subtotal.value }]}>Q</Text>
          <Text style={[styles.subValue, { color: t.subtotal.value }]}>{formatMoney(subtotal)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row: { flexDirection: 'row' },
  center: { textAlign: 'center' },
  headerCell: { alignItems: 'center', justifyContent: 'center', paddingVertical: 10, paddingHorizontal: 2 },
  headerText: { fontSize: 11, fontWeight: '800', letterSpacing: 0.8 },
  sectionLabel: { alignItems: 'center', paddingVertical: 6 },
  sectionLabelText: { fontSize: 12, fontWeight: '800', fontStyle: 'italic', letterSpacing: 1.5 },
  cellInput: { minHeight: 44, paddingHorizontal: 6, paddingVertical: 8, fontSize: 15, color: colors.ink },
  descCell: { flexDirection: 'row', alignItems: 'center' },
  removeBtn: { paddingHorizontal: 8, paddingVertical: 4 },
  removeText: { color: colors.red, fontSize: 14, fontWeight: '700' },
  totalCell: { justifyContent: 'center', alignItems: 'flex-end', paddingHorizontal: 6 },
  totalText: { fontSize: 15, color: colors.ink },
  addBtn: { paddingVertical: 10, alignItems: 'center', backgroundColor: '#F6F7F9' },
  addBtnPressed: { backgroundColor: '#E9ECF0' },
  addText: { fontSize: 13, fontWeight: '700', color: colors.silverDark },
  subLabelCell: { justifyContent: 'center', alignItems: 'center', paddingVertical: 8 },
  subLabel: { fontSize: 11, fontWeight: '900', letterSpacing: 0.8 },
  subValueCell: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 6 },
  inline: { justifyContent: 'flex-end', gap: 6 },
  subQ: { fontSize: 13, fontWeight: '800' },
  subValue: { fontSize: 15, fontWeight: '800' },
});
