import { useReducer } from "react";
import { Task } from "../types/Task";
import { todosReducer, initialState } from "../reducers/todoReducer";
import { Alert } from "react-native";

export type UseTodoResult = {
  todos: Task[];
  addTodo: (todo: string) => void;
  deleteTodo: (id: number) => void;
  toggleTodo: (id: number) => void;
  clearTodos: () => void;
};

export function useTodo(): UseTodoResult {
  const [todoState, changeTodoState] = useReducer(todosReducer, initialState);

  const addTodo = (text: string) => {
    const trimInput = text.trim();
    if (!trimInput) return;

    changeTodoState({
      type: "add",
      task: {
        id: Date.now(),
        text: trimInput,
        completed: 0,
      },
    });
  };

  const deleteTodo = (id: number) => changeTodoState({ type: "remove", id })
  const toggleTodo = (id: number) => changeTodoState({ type: "toggle", id })

  const clearTodos = () => {
    Alert.alert(
      "Clear all tasks?",
      "This permanently deletes all saved tasks.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: () => {
            changeTodoState({ type: "clear" });
          },
        },
      ],
    );
  };

    


  return {
    todos: todoState,
    addTodo,
    deleteTodo,
    toggleTodo,
    clearTodos,
  };
}
