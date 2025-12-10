import React from 'react'
import './Box.css';



export const Box = ({value, onClick, xJogador}) => {
  // pega o valor da box e checando se é "x" ou "o" para alterar o estilo 
  const style = value == "X" ? "box x" : "box o";

  let hoverClass = null;
  if (value === null) {
    hoverClass = xJogador ? 'x-hover' : 'o-hover';
  }

  return (
    <button className={`${style} ${hoverClass}`} onClick={onClick}>
      {value}
    </button>
    
  )
}
