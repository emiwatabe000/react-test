import React, { useState } from "react";
import { TodoList } from "./conmponents/TodoList";
import { Tab } from "./type";
import { createTodos } from "./utils";
const todos = createTodos();
function App() {
  const [tab, setTab] = useState<Tab>("all");
  const [isDark, setIsDark] = useState(false);
  return (
    <>
      <button onClick={() => setTab("all")}>All</button>
      <button onClick={() => setTab("active")}>Active</button>
      <button onClick={() => setTab("completed")}>Completed</button>
      <br />
      <label>
        <input
          type="checkbox"
          checked={isDark}
          onChange={(e) => setIsDark(e.target.checked)}
        />
        Dark mode
      </label>
      <hr />
      <TodoList todos={todos} tab={tab} theme={isDark ? "dark" : "light"} />
    </>
  );
}
export default App;