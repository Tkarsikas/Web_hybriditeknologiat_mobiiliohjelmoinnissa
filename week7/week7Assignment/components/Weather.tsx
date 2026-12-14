import { StyleSheet, Text, View } from "react-native"
import { CurrentWeather } from "../types/types"

interface WeatherProps {
  current: CurrentWeather
  place: string
}

export default function Weather({ current, place }: WeatherProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Tämänhetkinen sää {place}</Text>

      <View style={styles.temperaturePanel}>
        <Text style={styles.metricLabel}>Lämpötila</Text>
        <Text style={styles.temperature}>
          {current.temperature_2m.toFixed(1)} °C
        </Text>
      </View>

      <View style={styles.metricRow}>
        <View style={styles.metric}>
          <Text style={styles.metricLabel}>Tuuli</Text>
          <Text style={styles.metricValue}>
            {current.wind_speed_10m.toFixed(1)} m/s
          </Text>
        </View>
        <View style={styles.metric}>
          <Text style={styles.metricLabel}>Paine</Text>
          <Text style={styles.metricValue}>
            {current.pressure_msl.toFixed(0)} hPa
          </Text>
        </View>
      </View>

      <View style={styles.metricRow}>
        <View style={styles.metric}>
          <Text style={styles.metricLabel}>Tuulen suunta</Text>
          <Text style={styles.metricValue}>
            {Math.round(current.wind_direction_10m)}°
          </Text>
        </View>
        <View style={styles.metric}>
          <Text style={styles.metricLabel}>Sade</Text>
          <Text style={styles.metricValue}>
            {current.precipitation.toFixed(1)} mm
          </Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    alignSelf: "center",
    width: "100%",
    maxWidth: 460,
    padding: 18,
    borderRadius: 20,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e5eaf0",
    shadowColor: "#172b4d",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  heading: {
    marginBottom: 14,
    color: "#243247",
    fontSize: 18,
    fontWeight: "700",
  },
  temperaturePanel: {
    marginBottom: 12,
    padding: 18,
    borderRadius: 16,
    backgroundColor: "#eef6ff",
  },
  metricLabel: {
    color: "#65758b",
    fontSize: 13,
    fontWeight: "500",
  },
  temperature: {
    marginTop: 4,
    color: "#163a63",
    fontSize: 38,
    fontWeight: "700",
  },
  metricRow: {
    flexDirection: "row",
    marginHorizontal: -5,
  },
  metric: {
    flex: 1,
    minHeight: 76,
    justifyContent: "center",
    margin: 5,
    padding: 12,
    borderRadius: 14,
    backgroundColor: "#f6f8fb",
  },
  metricValue: {
    marginTop: 5,
    color: "#243247",
    fontSize: 16,
    fontWeight: "600",
  },
})

