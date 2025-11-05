import { setuid } from "process";
import React, { useContext } from "react";
import UserContext from "./UserContext";

export default function GrandChild(){
  const context = useContext(UserContext);
  if(!context) return null;
  const {user, setUser} = context;

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) =>{
    setUser({ ...user, name: e.target.value });
  }
  const handleAgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser({ ...user, age: Number(e.target.value) });
  };
  return (
    <section style={{backgroundColor:"#ffffdb"}}>
      <p>name : {user.name}</p>
      <p>age  : {user.age}</p>

      <input value={user.name} onChange={handleNameChange} placeholder="名前を入力" />
      <input type="number" value={user.age} onChange={handleAgeChange} placeholder="年齢を入力" />
    </section>
  )
}