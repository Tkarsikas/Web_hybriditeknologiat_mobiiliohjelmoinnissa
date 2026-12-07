import {CameraView, useCameraPermissions, BarcodeScanningResult } from "expo-camera"
import { StatusBar } from "expo-status-bar"
import { useState } from "react"
import { Button, StyleSheet, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

export default function App() {
  const [permission, requestPermission] = useCameraPermissions()
  const [scanned, setScanned] = useState<boolean | null>(null)
  const [barcode, setBarcode] = useState<string>("")

  if (!permission) {
    return <SafeAreaView style={styles.container} />
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.message}>
          Need your permission to show the camera
        </Text>
        <Button onPress={requestPermission} title="gran permission" />
      </SafeAreaView>
    );
  }

  const handleBarcodeScanned = (result: BarcodeScanningResult) => {
    if (scanned === null) {
      return
    }
    setBarcode(result.data)
    setScanned(true)
  }

  return (
    <SafeAreaView style={styles.container}>
      <CameraView
        style={{ flex: 1 }}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes: ["qr", "ean13"] }}
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
      />

      <View style={styles.buttonContainer}>
        {scanned === null ? (
          <>
            <Text style={styles.text}>Ready to scan</Text>
            <View style={styles.buttonRow}>
              <Button title="Scan" onPress={() => setScanned(false)} />
            </View>
          </>
        ) : scanned === false ? (
          <>
            <Text style={styles.text}>Scanning...</Text>
            <View style={styles.buttonRow}>
              <Button title="Stop scanning" onPress={() => setScanned(null)} />
            </View>
          </>
        ) : (
          <>
            <Text style={styles.text}>Viivakoodi: {barcode}</Text>
            <View style={styles.buttonRow}>
              <Button title="Scan again" onPress={() => setScanned(false)} />
              <Button title="Stop scanning" onPress={() => setScanned(null)} />
            </View>
          </>
        )}
      </View>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 64,
    left: 16,
    right: 16,
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    borderRadius: 12,
    padding: 16,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    marginTop: 8,
  },
  text: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
  },
});
