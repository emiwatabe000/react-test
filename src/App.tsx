import React, { useEffect, useState } from 'react';
import logo from './logo.svg';
import './App.css';


function App() {
  const [count, setCount] = useState(0);

  function handleClick(){
    setCount(count + 1);
  }

  useEffect(()=>{
    console.log('実行！');
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <div>
          <p>count: {count}</p>
          <button onClick={handleClick}>クリック</button>
        </div>      
      </header>
    </div>
  );
}

export default App;
