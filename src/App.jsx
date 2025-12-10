import { useState } from 'react'
import {Grade} from "./components/Grade"
import GameOver from './components/GameOver';
import GameState from './components/GameState';
import desenhandoXSoundAsset from './efeitos-sonoros/desenhando_x.mp3';
import desenhandoOSoundAsset from './efeitos-sonoros/desenhando_o.mp3';
import vitoriaSoundAsset from './efeitos-sonoros/vitoria.mp3';
import empateSoundAsset from './efeitos-sonoros/empate.mp3';
import './App.css'

// efeitos sonoros
const desenhandoXSound = new Audio(desenhandoXSoundAsset);
const desenhandoOSound = new Audio(desenhandoOSoundAsset);
const vitoriaSound = new Audio(vitoriaSoundAsset);
const empateSound = new Audio(empateSoundAsset);

function App() {
  
  // estabelecer as condições de vitória
  const condicoes = [
    [0, 1, 2], // h1
    [3, 4, 5], // h2
    [6, 7, 8], // h3
    
    [0, 3, 6], // v1
    [1, 4, 7], // v2
    [2, 5, 8], // v3
    
    [0, 4, 8], // d1
    [2, 4, 6] // d2
  ]
  
  // criação da grid 3x3 utilizando array e useState
  const [grade, setGrade] = useState(Array(9).fill(null));

  // troca do indicador (X ou O)
  const [xJogador, setXJogador] = useState(true); // true = para o jogo sempre começar com o X

  // 
  const [gameState, SetGameState] = useState(GameState.em_andamento);
  
  // o indicador (X ou O) só aparece quando o jogador clicar numa box
  const cliqueBox = (boxIdx) => {
    // atualiza a grade de acordo com o index da box
    const updateGrade = grade.map((value, idx) => {
      if (idx === boxIdx) {
        return xJogador === true ? "X" : "O"; // se xJogador for verdadeiro, ele add um X, se não, add O
      } else {
        return value;
      }
    })

    const vencedor = checkVitoria(updateGrade);
    if (vencedor === "X") {
      SetGameState(GameState.x_vencedor);
    } else if (vencedor === "O") {
      SetGameState(GameState.o_vencedor);
    } else if (!updateGrade.includes(null)) {
      SetGameState(GameState.empate);
    }

    setGrade(updateGrade); // chama a função de atualizar a grade

    setXJogador(!xJogador); 
  }

  // verificar se as condições de vitória foram atendidas
  const checkVitoria = (grade) => {
    for(let i = 0; i < condicoes.length; i++) {// iterar pela qtd de possibilidades
      const [x, y, z] = condicoes[i]; // armazena os índices das boxes
      
      if (grade[x] && grade[x] === grade[y] && grade[y] === grade[z]){
        return grade[x];
      }
    }
    if (grade.includes(null)){
      return "empate";
    }
  }

  // efeitos sonoros
  if (gameState === GameState.em_andamento) {
    if (xJogador !== true) {
      desenhandoXSound.play();
    } else if (xJogador === true) {
      desenhandoOSound.play();
    }
  } else if (gameState === GameState.empate) {
    empateSound.play();
  } else if (gameState === GameState.x_vencedor || gameState === GameState.o_vencedor) {
    vitoriaSound.play();
  }

  return (
    <>
    <div className = "container"> 
      <Grade xJogador = {xJogador} grade = {grade} onClick = {cliqueBox}/>

      <GameOver gameState = {gameState}/>
    </div>
    </>
  )
}

export default App
