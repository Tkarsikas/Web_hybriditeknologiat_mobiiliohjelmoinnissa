import { View, Text, StyleSheet } from 'react-native'
import { AccelerometerData } from '../types/AccelerometerData';

interface AccelerometerDisplayProps {
    data: AccelerometerData
}

export default function AccelerometerDataDisplay({data}: AccelerometerDisplayProps) {
    return (
        <>
            <Text style={styles.text}>x: {data.x.toFixed(2)}</Text>
            <Text style={styles.text}>y: {data.y.toFixed(2)}</Text>
            <Text style={styles.text}>z: {data.z.toFixed(2)}</Text>
        </>
    )
}

const styles = StyleSheet.create({
  text: {
    fontSize: 24,
    marginBottom: 16
  }
});
