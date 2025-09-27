import './App.css';
import { useState } from 'react';

function App() {
  const [count, setNum] = useState(0);
  const onClickButton = () => {
    // 1~100の内のランダムな整数を設定する
    setNum(Math.floor(Math.random()*100) + 1);
  }
  return (
    <div className="App">
      <header className="App-header">
        <button onClick={onClickButton}> クリック </button>
        <p>ランダム数 : {count} </p>
      </header>
    </div>
  );
}

export default App;
