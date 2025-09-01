import React from 'react';
import { TodoList } from "./TodoList";
import { Todo } from "./type";

function App() {
  const todos: Todo[] = [
  { id: 1, title: "Do laundry", isCompleted: false },
  { id: 2, title: "Buy groceries", isCompleted: true },
  { id: 3, title: "Clean the house", isCompleted: false },
  { id: 4, title: "Go for a run", isCompleted: true },
  { id: 5, title: "Finish work project", isCompleted: false },
  { id: 6, title: "Call mom", isCompleted: false },
  { id: 7, title: "Read a book", isCompleted: true },
  { id: 8, title: "Make dinner", isCompleted: false },
  { id: 9, title: "Do yoga", isCompleted: false },
  { id: 10, title: "Plan vacation", isCompleted: false },
  ];
  return (
    <div>
      <h1>My Todo List</h1>
      <TodoList todos={todos} />
    </div>
  );
}

export default App;
