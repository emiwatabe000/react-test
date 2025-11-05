import React from "react";
import GrandChild from "./GrandChild";

export default function Child(){
  return (
    <section style={{backgroundColor:"#dbffdb", padding:"5px"}}>
      <GrandChild></GrandChild>
    </section>
  )
}