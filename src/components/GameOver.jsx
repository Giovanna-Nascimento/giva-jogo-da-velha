import React from 'react'
import GameState from './GameState'

export const GameOver = ({gameState}) => {
  switch (gameState){
    case GameState.em_andamento:
        return null;
    case GameState.x_vencedor:
      return <div className="game-over">Jogador X venceu!</div>;
    case GameState.o_vencedor:
      return <div className="game-over">Jogador O venceu!</div>;
    case GameState.empate:
      return <div className="game-over">Empate!</div>;
    default:
      return null;
  }
}

export default GameOver;