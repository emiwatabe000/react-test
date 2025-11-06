import React from "react";
type Props = {
  handleClick: () => void;
};
const ChildComponent: React.FC<Props> = ({ handleClick }) => {
  console.log("render Child");
  return <button onClick={handleClick}>Child</button>;
};

export const Child = React.memo(ChildComponent);