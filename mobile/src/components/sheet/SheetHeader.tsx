import type { ReactNode } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { Cell, Row, useSheetTheme } from './Cell';

const logo = require('../../../assets/images/logo.jpg');

/** Encabezado: Logo | "ORDEN DE SERVICIO Y REPARACIÓN" | campos meta (children). */
export function SheetHeader({ children, subtitleSmall = false }: { children: ReactNode; subtitleSmall?: boolean }) {
  const t = useSheetTheme();
  return (
    <Row>
      <Cell basis={110} grow={0} style={styles.logoCell}>
        <Image source={logo} style={styles.logo} resizeMode="contain" accessibilityLabel="Logo Taller Pirri" />
      </Cell>
      <Cell basis={180} style={[styles.titleCell, { backgroundColor: t.title.bg }]}>
        <Text style={[styles.title, { color: t.title.fg, letterSpacing: t.title.letterSpacing }]}>
          ORDEN DE SERVICIO
        </Text>
        <Text
          style={[
            styles.title,
            subtitleSmall && styles.subtitleSmall,
            { color: t.title.fg, letterSpacing: t.title.letterSpacing },
          ]}
        >
          Y REPARACIÓN
        </Text>
      </Cell>
      <View style={styles.meta}>{children}</View>
    </Row>
  );
}

const styles = StyleSheet.create({
  logoCell: { alignItems: 'center', justifyContent: 'center', padding: 8, backgroundColor: '#fff' },
  logo: { width: 92, height: 60 },
  titleCell: { alignItems: 'center', justifyContent: 'center', paddingVertical: 12, paddingHorizontal: 8 },
  title: { fontSize: 17, fontWeight: '900', textAlign: 'center' },
  subtitleSmall: { fontSize: 14, marginTop: 6 },
  // Los campos meta usan basis="100%" para apilarse uno por fila.
  meta: { flexGrow: 1, flexBasis: 260, flexDirection: 'row', flexWrap: 'wrap' },
});
