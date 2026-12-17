import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { useFetch } from "@local/use-fetch/src";

export default function App() {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/posts/1",
  );
  console.log({ data, loading, error });
  type Forecast = {
    current: {
      temperature_2m: number;
      wind_speed_10m: number;
    };
  };

  const latitude = 60.17;
  const longitude = 24.94;

  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${latitude}&longitude=${longitude}` +
    `&current=temperature_2m,wind_speed_10m` +
    `&wind_speed_unit=ms&timezone=auto`;

  const { data: weather , loading: weatherLoading, error:weatherError } = useFetch<Forecast>(url);
    console.log({weather , weatherLoading, weatherError });

  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
