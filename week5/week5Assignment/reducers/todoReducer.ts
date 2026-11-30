import { Task } from "../types/Task"

export type TodoAction =
    | {type: "add"; task: Task}
    | {type: "remove"; id: number}
    | {type: "toggle"; id: number}
    | {type: "clear"}

export const initialState: Task[] = []

export function todosReducer (tasks: Task[], action: TodoAction ): Task[] {
    switch (action.type) {
        case "add":
            return [...tasks, action.task]
        case "remove":
            return tasks.filter((task) => task.id !== action.id)
        case "toggle":
            return tasks.map((task) =>
                task.id === action.id
            ? {...task, completed: task.completed === 0 ? 1 : 0}
            : task)
        case "clear":
            return []
        }
}