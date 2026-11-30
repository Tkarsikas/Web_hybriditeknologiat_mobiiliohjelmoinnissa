import { StatusBar } from "expo-status-bar";
import { Text, View, TextInput, FlatList, Button, Alert, Pressable } from "react-native";
import styles from "./CSS/styles";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Task } from "./types/Task";
import Row from "./components/Row";
import { useTodo } from "./hooks/useTodo";


export default function App() {
  const [input, setInput] = useState<string>("");
  const { todos , addTodo, deleteTodo, toggleTodo, clearTodos} = useTodo()

  const addTask = () => {
    addTodo(input)
    setInput("")
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerText}>Todo list</Text>
      <View style={styles.textInput}>
        <TextInput
          style={styles.textInputText}
          value={input}
          onChangeText={setInput}
          placeholder="Add new task..."
          onSubmitEditing={addTask}
        />
        <Pressable onPress={addTask} style={styles.saveButton}>
          <Text style={styles.saveText}>Save</Text>
        </Pressable>
      </View>
      <FlatList<Task>
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }: {item: Task}) => (
          <Row item={item} deleteTodo={deleteTodo} toggleTodo={toggleTodo} />
        )}
        ListFooterComponent={
          <Button 
            title="Clear all tasks"
            onPress={clearTodos}
            />
        }
      />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}
