import React, { useState, useEffect } from "react";
import { View, TextInput, StyleSheet, Platform } from "react-native";
import Constants from "expo-constants";

type Props = {
  value: string;
  setValue: (value: string) => void;
};

export default function Search({ value = '', setValue }: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search cocktails (e.g. margarita)"
        value={value}
        onChangeText={setValue}
        style={styles.input}
        returnKeyType="search"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    paddingTop: Platform.OS === "android" ? Constants.statusBarHeight : 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    paddingHorizontal: 8,
    marginRight: 8,
    height: 40,
  },
});
