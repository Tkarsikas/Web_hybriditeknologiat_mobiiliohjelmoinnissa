import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View, FlatList } from "react-native";
import Header from "./components/Header";
import Row from "./components/Row";
import type { Drink, CocktailResponse } from "./types/coctailTypes";
import Search from "./components/Search";

export default function App() {
  const [drinks, setDrinks] = useState<Drink[] | null>(null);
  const [query, setQuery] = useState<string>("margarita")

  const controller = new AbortController();


  useEffect(() => {
    const url = "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=" + encodeURIComponent(query);
    async function fetchCocktails(): Promise<void> {
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) {
          console.error(
            `Network response was not ok: ${res.status} ${res.statusText}`,
          );

          return;
        }
        const data: CocktailResponse = await res.json();
        // normalize and filter unexpected nulls in the API response.
        const list = Array.isArray(data.drinks)
          ? data.drinks.filter(Boolean)
          : null;
        setDrinks(list);
      } catch (err) {
        if (controller.signal.aborted) return
        console.error("Failed to fetch cocktails:", err);
      }
    }

    const timer = setTimeout(() => {
      fetchCocktails();
    }, 300);

    return () => {
      controller.abort();
      clearTimeout(timer);
    }
  }, [query]);

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Search value={query} setValue={setQuery} />
      {drinks && drinks.length > 0 ? (
        <>
          <Header />
          <FlatList
            data={drinks}
            keyExtractor={(d, index) =>
              d?.idDrink ? String(d.idDrink) : String(index)
            }
            renderItem={({ item }) => <Row item={item} />}
            contentContainerStyle={styles.list}
          />
        </>
      ) : (
        <View style={styles.centered}>
          <Text>No drinks found.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "stretch",
    justifyContent: "flex-start",
    paddingTop: 8,
  },
  list: {
    flexGrow: 1,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
  },
});
