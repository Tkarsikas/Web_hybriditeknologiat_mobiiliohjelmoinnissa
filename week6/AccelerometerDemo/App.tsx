import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import AccelerometerDataDisplay from './components/AccelerometerDataDisplay';
import { useAccelerometerData } from './hooks/useAccelerometerData';

export default function App() {
  const {data, isAvailable} = useAccelerometerData()
  
  return (
    <View style={styles.container}>
      {isAvailable === null ? (
        <Text>Checking for accelerometer...</Text>
      ) : isAvailable ? (
        <AccelerometerDataDisplay data={data} />
      ) : (
        <Text>Accelerometer is not available on this device</Text>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  }
});
