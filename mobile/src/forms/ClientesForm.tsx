import { StyleSheet, Text, View } from 'react-native';

import { Field, Row, Sheet, useCellBorder } from '../components/sheet/Cell';
import { DateField } from '../components/sheet/DateField';
import { ItemsSection, ItemsTableHeader } from '../components/sheet/ItemsSection';
import { SheetHeader } from '../components/sheet/SheetHeader';
import { SummarySection } from '../components/sheet/SummarySection';
import type { OrderForm } from '../hooks/useOrderForm';
import { FOOTER_CLOSING, FOOTER_MESSAGE } from '../constants/business';
import { colors } from '../theme/colors';
import { clientesTheme } from '../theme/sheetThemes';

function Footer() {
  const border = useCellBorder();
  return (
    <View style={[border, styles.footer]}>
      <Text style={styles.footerText}>{FOOTER_MESSAGE}</Text>
      <Text style={styles.footerText}>{FOOTER_CLOSING}</Text>
    </View>
  );
}

/** Formulario "Clientes" — réplica de assets/clientes.jpg. */
export function ClientesForm({ form }: { form: OrderForm }) {
  const { order, totals, setField, setFecha } = form;
  const META_LABEL = 112;

  return (
    <Sheet theme={clientesTheme}>
      <SheetHeader subtitleSmall>
        <DateField basis="100%" labelWidth={META_LABEL} label="Fecha" value={order.fecha} onChange={setFecha} />
        <Field
          tone="meta"
          basis="100%"
          labelWidth={META_LABEL}
          label="Encargado"
          value={order.encargado}
          onChangeText={(v) => setField('encargado', v)}
          placeholder="Nombre"
          autoCapitalize="words"
        />
        <Field
          tone="meta"
          basis="100%"
          labelWidth={META_LABEL}
          label="Teléfono"
          value={order.telefono}
          onChangeText={(v) => setField('telefono', v)}
          keyboardType="phone-pad"
        />
      </SheetHeader>

      <Row>
        <Field basis={260} label="Cliente" value={order.nombre} onChangeText={(v) => setField('nombre', v)} />
        <Field basis={260} label="Dirección" value={order.direccion} onChangeText={(v) => setField('direccion', v)} />
      </Row>

      <Row>
        <Field basis={150} label="Marca" value={order.marca} onChangeText={(v) => setField('marca', v)} />
        <Field basis={150} label="Línea" value={order.linea} onChangeText={(v) => setField('linea', v)} />
        <Field
          basis={150}
          label="Placa"
          value={order.placa}
          onChangeText={(v) => setField('placa', v)}
          autoCapitalize="characters"
        />
        <Field
          basis={150}
          label="Año"
          value={order.anio}
          onChangeText={(v) => setField('anio', v)}
          keyboardType="number-pad"
        />
      </Row>

      <Row>
        <Field
          basis={260}
          label="Kilometraje actual"
          value={order.km}
          onChangeText={(v) => setField('km', v)}
          keyboardType="number-pad"
        />
        <Field
          basis={260}
          label="Prox. servicio"
          value={order.proxServicio}
          onChangeText={(v) => setField('proxServicio', v)}
          placeholder="Fecha o Km"
        />
      </Row>

      <ItemsTableHeader />
      <ItemsSection
        form={form}
        section="repuestos"
        title="REPUESTOS"
        addLabel="Agregar repuesto"
        subtotal={totals.repuestos}
      />
      <ItemsSection
        form={form}
        section="manoObra"
        title="MANO DE OBRA"
        addLabel="Agregar mano de obra"
        subtotal={totals.manoObra}
      />

      <SummarySection
        form={form}
        obsBasis={260}
        obsLabel="RECOMENDACIONES"
        obsPlaceholder="Ingrese recomendaciones relevantes..."
      />

      <Footer />
    </Sheet>
  );
}

const styles = StyleSheet.create({
  footer: { backgroundColor: colors.yellow, paddingVertical: 12, paddingHorizontal: 12, alignItems: 'center' },
  footerText: { fontSize: 13, fontWeight: '800', color: colors.ink, textAlign: 'center' },
});
