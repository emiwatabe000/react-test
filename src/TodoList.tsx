import React from 'react';
import { Todo } from "./type";

type Props = {
  todos: Todo[];
}

export function TodoList({todos}: Props){
  return (
    <div>
      {todos.length === 0 && <p>No todos yet.</p>}
      {todos.length > 0 && (
        <ul>
          {todos.map((todo) =>(
            <li key={todo.id}
                style={{
                  textDecoration: todo.isCompleted ? "line-through" : "none"
                }}
            >
              {todo.title}
            </li>
          ))}
        </ul>      
      )}
    </div>
  );
};