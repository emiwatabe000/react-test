import { filterTodos } from "../utils";
import { Tab, Theme, Todos } from "../type";
import "./TodoList.css";
import { useMemo } from "react";
type Props = {
  todos: Todos[];
  theme: Theme;
  tab: Tab;
};
export const TodoList: React.FC<Props> = ({ todos, theme, tab }) => {
  const visibleTodos = useMemo(() => {
    return filterTodos(todos, tab);
  }, [todos, tab]); 

  return (
    <div className={theme}>
      <ul>
        {visibleTodos.map((todo) => (
          <li key={todo.id}>
            {todo.completed ? <s>{todo.text}</s> : todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
};