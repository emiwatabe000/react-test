import React from 'react';
import './index.css';
import { Button } from './Button';

function App() {
  return (
    <div className="App">
      {/* props 設問(1) */}
      <div className='props-no1'>
        <p>props 設問(1)</p>
        <Button>押せるボタン</Button>
        <Button disabled>押せないボタン</Button>
      </div>
    </div>
  );
}

export default App;
