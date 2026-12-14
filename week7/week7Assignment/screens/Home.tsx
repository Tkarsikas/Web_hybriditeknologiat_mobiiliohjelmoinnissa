import { StatusBar } from "expo-status-bar"
import { Button, StyleSheet, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useLocation } from "../hooks/useLocation"
import { useWeather } from "../hooks/useWeather"
import { useLayoutEffect } from "react"
import Weather from "../components/Weather"
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { Ionicons } from '@expo/vector-icons'
import { RootStackParamList } from "../types/types"


type Props = NativeStackScreenProps<RootStackParamList, 'HomeScreen'>

export default function Home({navigation}:Props) {
  const { location, place } = useLocation()
  const { weather, loading } = useWeather({
    latitude: location.latitude,
    longitude: location.longitude,
  })

  useLayoutEffect(() => {
    navigation.setOptions({
        title: "Sää sijainnissasi",
      headerStyle: { backgroundColor: "red" },
      headerTitleStyle: { color: "#fff" },
      headerRight: () => (
        <Ionicons
          name="search"
          size={24}
          color="#fff"
          style={{ marginRight: 0, padding: 0 }}
          onPress={() => navigation.navigate("SearchScreen")}
        />
      ),
    })
  }, [])

  return (
    <SafeAreaView style={styles.container}>
      {loading || !place || !weather ? (
        <Text>Haetaan sijaintia ja säätietoja...</Text>
      ) : (
        <View>
          <Weather current={weather.current} place={place.city ?? "paikkaa ei tunnistettu"} />
        </View>
      )}
      <Button
        title="Avaa kartta"
        onPress={() => navigation.navigate("MapScreen")}
      />
      <StatusBar style="auto" />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})