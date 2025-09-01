import React from 'react';

type Props = {
  title: string;
  isCompleted?: boolean;
  handleClick: () => void;
 };

export const Todo: React.FC<Props> = ({title, isCompleted = false, handleClick}) => {
  return (
    <div
      style = {{
        textDecoration: isCompleted ? 'line-through' : 'none'
      }}
      onClick = {handleClick}
    >
      {title}
    </div>
  )
}