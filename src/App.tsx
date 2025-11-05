import React, { useState } from 'react';
import UserContext, {User} from './UserContext';
import Child from './Child';

export default function App() {
  const [user, setUser] = useState({name: "tanaka", age: 30});

   return (
    <UserContext.Provider value={{user, setUser}}>
      <main style={{backgroundColor:"#dbffff",padding:"10px"}}>
        <Child></Child>
      </main>
    </UserContext.Provider>
  );
}