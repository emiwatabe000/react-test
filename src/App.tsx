import { useState } from 'react';
import './App.css';

function App() {
  const [text, setText] = useState("");
  const showAlert = () =>{
    alert(text);
  }
  return (
    <div className="App">
      <header className="App-header">
        <input type="text" onChange={(event) => setText(event.target.value)} />
        <br></br>
        <button onClick = {showAlert}>クリック</button>
      </header>
    </div>
  );
}

export default App;
