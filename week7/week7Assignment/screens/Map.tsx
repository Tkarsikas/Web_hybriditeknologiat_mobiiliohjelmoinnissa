import { useLayoutEffect } from "react"
import { NativeStackScreenProps } from "@react-navigation/native-stack"
import { StyleSheet, View } from "react-native"
import Map from "../components/Map"
import { useLocation } from "../hooks/useLocation"
import { RootStackParamList } from "../types/types"


type Props = NativeStackScreenProps<RootStackParamList, "MapScreen">

export default function MapScreen({ navigation }: Props) {
  const { location } = useLocation()

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Kartta",
      headerStyle: { backgroundColor: "red" },
      headerTintColor: "#fff",
    })
  }, [navigation])

  return (
    <View style={styles.container}>
      <Map region={location} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})
