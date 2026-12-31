import { Image, StyleSheet, Text, View } from 'react-native';

import { Cell, Field, Row, Sheet } from '../components/sheet/Cell';
import { DateField } from '../components/sheet/DateField';
import { ItemsSection, ItemsTableHeader } from '../components/sheet/ItemsSection';
import { SheetHeader } from '../components/sheet/SheetHeader';
import { SummarySection } from '../components/sheet/SummarySection';
import type { OrderForm } from '../hooks/useOrderForm';
import { colors } from '../theme/colors';
import { empresasTheme } from '../theme/sheetThemes';

const firmaDueno = require('../../assets/images/firma-dueno.jpg');

/** Formulario "Empresas" — réplica de assets/empresas.jpg. */
export function EmpresasForm({ form }: { form: OrderForm }) {
  const { order, totals, setField, setFecha } = form;
  const META_LABEL = 104;

  return (
    <Sheet theme={empresasTheme}>
      <SheetHeader>
        <Field
          tone="meta"
          basis="100%"
          labelWidth={META_LABEL}
          label="Orden #"
          value={order.orden}
          onChangeText={(v) => setField('orden', v)}
          placeholder="0001"
          keyboardType="number-pad"
        />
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
      </SheetHeader>

      <Row>
        <Field basis={260} label="Empresa" value={order.nombre} onChangeText={(v) => setField('nombre', v)} />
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
          basis={110}
          label="Año"
          value={order.anio}
          onChangeText={(v) => setField('anio', v)}
          keyboardType="number-pad"
        />
        <Field
          basis={190}
          label="Teléfono"
          value={order.telefono}
          onChangeText={(v) => setField('telefono', v)}
          keyboardType="phone-pad"
        />
        <Field
          basis={110}
          label="Km"
          value={order.km}
          onChangeText={(v) => setField('km', v)}
          keyboardType="number-pad"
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

      <SummarySection form={form} />

      {/* Firma y sello del Jefe de Taller + espacio en blanco para Autorización */}
      <Row>
        <Cell basis={150} style={styles.signatureImgCell}>
          <Image
            source={firmaDueno}
            style={styles.signatureImg}
            resizeMode="contain"
            accessibilityLabel="Firma y sello del Jefe de Taller"
          />
        </Cell>
        <Cell basis={150} style={styles.signature}>
          <View style={styles.signatureLine} />
          <Text style={styles.signatureLabel}>AUTORIZACIÓN</Text>
        </Cell>
      </Row>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  signatureImgCell: { alignItems: 'center', justifyContent: 'center', paddingVertical: 8, paddingHorizontal: 10 },
  signatureImg: { width: '92%', height: 76 },
  signature: { alignItems: 'center', justifyContent: 'flex-end', paddingTop: 56, paddingBottom: 14 },
  signatureLine: { width: '70%', height: 1.5, backgroundColor: colors.ink, marginBottom: 10 },
  signatureLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 2, color: colors.ink },
});
