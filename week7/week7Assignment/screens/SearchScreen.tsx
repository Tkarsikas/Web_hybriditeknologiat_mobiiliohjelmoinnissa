import { useLayoutEffect, useState } from "react"
import { NativeStackScreenProps } from "@react-navigation/native-stack"
import * as Location from "expo-location"
import { StyleSheet, Text, View } from "react-native"
import Search from "../components/Search"
import Weather from "../components/Weather"
import { useWeather } from "../hooks/useWeather"
import { RootStackParamList } from "../types/types"

type Props = NativeStackScreenProps<RootStackParamList, "SearchScreen">

type SearchLocation = {
  latitude: number
  longitude: number
  name: string
}

export default function SearchScreen({ navigation }: Props) {
  const [value, setValue] = useState("")
  const [searchLocation, setSearchLocation] = useState<SearchLocation | null>(null)
  const [searchingLocation, setSearchingLocation] = useState(false)
  const [searchError, setSearchError] = useState<string | null>(null)
  const { weather, loading, error: weatherError, } = useWeather({
    latitude: searchLocation?.latitude,
    longitude: searchLocation?.longitude,
  })


  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Hae säätä",
      headerStyle: { backgroundColor: "red" },
      headerTintColor: "#fff",
    })
  }, [navigation])

  const searchForLocation = async () => {
    const query = value.trim()
    if (!query) {
      setSearchLocation(null)
      setSearchError("Kirjoita ensin paikkakunnan nimi.")
      return
    }

    setSearchingLocation(true)
    setSearchLocation(null)
    setSearchError(null)

    try {
      const [result] = await Location.geocodeAsync(query)
      if (!result) {
        setSearchError("Paikkaa ei löytynyt. Tarkista hakusana ja yritä uudelleen.")
        return
      }

      setSearchLocation({
        latitude: result.latitude,
        longitude: result.longitude,
        name: query,
      })
    } catch (error) {
      console.error("Paikan haku epäonnistui:", error)
      setSearchError("Paikan haku epäonnistui. Yritä uudelleen.")
    } finally {
      setSearchingLocation(false)
    }
  }

  return (
    <View style={styles.container}>
      <Search value={value} setValue={setValue} onSubmit={searchForLocation} />
      {searchingLocation ? (
        <Text>Haetaan paikkakuntaa...</Text>
      ) : searchError ? (
        <Text>{searchError}</Text>
      ) : !searchLocation ? (
        <Text>Kirjoita paikkakunta ja paina hakua.</Text>
      ) : loading ? (
        <Text>Haetaan säätietoja...</Text>
      ) : weatherError ? (
        <Text>Säätietojen haku epäonnistui: {weatherError}</Text>
      ) : weather ? (
        <View>
          <Weather current={weather.current} place={searchLocation.name} />
        </View>
      ) : (
        <Text>Haetaan säätietoja...</Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})


