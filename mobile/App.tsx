import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { Toolbar } from './src/components/Toolbar';
import { ClientesForm } from './src/forms/ClientesForm';
import { EmpresasForm } from './src/forms/EmpresasForm';
import { useOrderForm } from './src/hooks/useOrderForm';
import { exportOrderPdf } from './src/pdf/exportPdf';
import { colors } from './src/theme/colors';
import type { FormVariant } from './src/types/order';

function MainScreen() {
  const [variant, setVariant] = useState<FormVariant>('empresas');
  const [exporting, setExporting] = useState(false);

  // Estado separado en memoria por variante para no perder datos al alternar entre pestañas.
  const empresasForm = useOrderForm();
  const clientesForm = useOrderForm();
  const activeForm = variant === 'empresas' ? empresasForm : clientesForm;

  const handleExport = async () => {
    setExporting(true);
    try {
      await exportOrderPdf(variant, activeForm.order, activeForm.totals);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'No se pudo generar el PDF.';
      Alert.alert('Error al exportar', message);
    } finally {
      setExporting(false);
    }
  };

  const handleClear = () => {
    if (Platform.OS === 'web') {
      activeForm.reset();
      return;
    }
    Alert.alert(
      'Limpiar formulario',
      '¿Seguro que deseas borrar todos los campos de esta orden?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Limpiar', style: 'destructive', onPress: activeForm.reset },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBar style="light" />
      <Toolbar
        variant={variant}
        onSelectVariant={setVariant}
        onExportPdf={handleExport}
        onClear={handleClear}
        exporting={exporting}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.sheetWrap}>
            {variant === 'empresas' ? (
              <EmpresasForm form={empresasForm} />
            ) : (
              <ClientesForm form={clientesForm} />
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <MainScreen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.ink,
  },
  flex: {
    flex: 1,
    backgroundColor: colors.app,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 10,
    paddingBottom: 32,
  },
  sheetWrap: {
    maxWidth: 960,
    width: '100%',
    alignSelf: 'center',
  },
});
