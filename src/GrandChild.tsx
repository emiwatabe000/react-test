import React from "react";
import { useUser } from "./UserContext";

export default function GrandChild(){
  const user = useUser();

  return (
    <section style={{backgroundColor:"#ffffdb"}}>
      <p>name : {user.name}</p>
      <p>age  : {user.age}</p>
    </section>
  )
}