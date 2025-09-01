import React from 'react';
import { Todo } from './Todo';

const App: React.FC = () => {
  const handleTodoClick = () => {
    console.log("Todo clicked");
  };
  return (
    <div>
      <h1>My Todo List</h1>
      <Todo title="Do laundry" handleClick={handleTodoClick} />
      <Todo
        title="Buy groceries"
        isCompleted={true}
        handleClick={handleTodoClick}
      />
    </div>
  );
};
export default App;