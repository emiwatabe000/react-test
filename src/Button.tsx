import React from 'react';

type ButtonProps = {
  disabled?: boolean;
  children: React.ReactNode;
};

export function Button(props : ButtonProps){
  return (
    <button disabled={props.disabled}>
      {props.children}
    </button>
  );
}