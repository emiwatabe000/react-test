import React, { useCallback, useState } from "react";
import { Child } from "./components/Child";
function App() {
  console.log("render App");
  const [count, setCount] = useState(0);

  const handleClick =　useCallback(() => {
    console.log("click");
  }, []);
  
  return (
    <>
      <p>Counter: {count}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>
        Increment count
      </button>
      <Child handleClick={handleClick} />
    </>
  );
}
export default App;