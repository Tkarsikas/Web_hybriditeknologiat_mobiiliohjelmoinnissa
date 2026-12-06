import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AccelerometerData } from './types/AccelerometerData';
import { Accelerometer } from 'expo-sensors';
import AccelerometerDataDisplay from './components/AccelerometerDataDisplay';

export default function App() {
  const [data, setData] = useState<AccelerometerData>({x:0,y:0,z:0})
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null)

  useEffect(() => {
    const checkAvailability = async() => {
      const available = await Accelerometer.isAvailableAsync()
      setIsAvailable(available)

      if(available){
        Accelerometer.setUpdateInterval(100)
    
        const subscription = Accelerometer.addListener(({x,y,z}) => {
          setData({x,y,z})
        })
        return () => {
          subscription.remove()
        }
      }
    }
    void checkAvailability()

  }, [])
  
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
