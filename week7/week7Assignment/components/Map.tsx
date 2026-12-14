import { StyleSheet } from "react-native"
import MapView, { Marker, Region } from "react-native-maps"

interface MapProps {
  region: Region
}

const Map = ({ region }: MapProps) => {
  return (
  <MapView style={styles.map} region={region}>
    <Marker
      coordinate={{
        latitude: region.latitude,
        longitude: region.longitude,
      }}
      title="Your Location"
      description="You are here"
      pinColor="red"
    />
  </MapView>
  )
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
})
export default Map
