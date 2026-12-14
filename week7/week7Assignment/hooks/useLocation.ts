import { useEffect, useState } from "react"
import { Region } from "react-native-maps"
import * as Location from "expo-location"

export const useLocation = () => {
  const DEFAULT_REGION: Region = {
    latitude: 65.0121,
    longitude: 25.4651,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  }

  const [location, setLocation] = useState<Region>(DEFAULT_REGION)
  const [place, setPlace] = useState<Location.LocationGeocodedAddress | null>(null)

  useEffect(() => {
    const getCurrentLocation = async (): Promise<void> => {
      try {
        // Request permission to access location
        const { status } = await Location.requestForegroundPermissionsAsync()
        if (status !== "granted") {
          console.log(
            "Permission denied",
            "Location permission is required to show your position",
          )
          return
        }
        // Get current location
        const currentLocation = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        })
        setLocation({
          latitude: currentLocation.coords.latitude,
          longitude: currentLocation.coords.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        })

        const [place] = await Location.reverseGeocodeAsync({
            latitude: currentLocation.coords.latitude, 
            longitude: currentLocation.coords.longitude
        })
        
        setPlace(place)

      } catch (error) {
        console.error(error)
      }
    }
    getCurrentLocation()
  }, [])
  return { location, place }
}
