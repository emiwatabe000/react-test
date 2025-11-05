import { Tab, Todos } from "./type";
const createTodos = () => {
  const todos = [];
  for (let i = 0; i < 50; i++) {
    todos.push({
      id: i,
      text: "Todo " + (i + 1),
      completed: Math.random() > 0.5,
    });
  }
  return todos;
};
const filterTodos = (todos: Todos[], tab: Tab) => {
  console.log(todos.length + ' todos for "' + tab + '" tab.');
  return todos.filter((todo) => {
    if (tab === "all") {
      return true;
    } else if (tab === "active") {
      return !todo.completed;
    } else if (tab === "completed") {
      return todo.completed;
    }
    return false;
  });
};
export { createTodos, filterTodos };