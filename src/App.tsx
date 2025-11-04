import React, { useEffect, useState } from 'react';
import logo from './logo.svg';
import './App.css';

type User = {
  id: number;
  name: string;
  email: string;
}
function App() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/users ")
    .then((res) => res.json())
    .then((data: User[]) => {
      console.log("ユーザーデータ : ", data);
      setUsers(data);
    })
    .catch(() => console.error("エラー！"))
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <>
        <img src={logo} className="App-logo" alt="logo" />
        <h3>ユーザー</h3>
        {users.map((user) => (
          <div key={user.id}>
            <p>名前: {user.name}</p>
            <p>Email: {user.email}</p>
            <hr />
          </div>
        ))}
        </>
      </header>
    </div>
  );
}

export default App;
