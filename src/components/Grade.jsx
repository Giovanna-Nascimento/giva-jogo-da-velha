import React from 'react'
import {Box} from "./Box"
import "./Grade.css"

export const Grade = ({grade, onClick, xJogador}) => {
// iterar pela lista da div e criar a grade 3x3 
    return (
    <div className='grade'>
        {grade.map((value, idx) => {
            return <Box value = {value} xJogador={xJogador} onClick = {() => value === null && onClick(idx)}/> // value === null: o valor somente será alterado se o seu valor inicial for nulo (impedindo que possamos mudar uma box que já foi clicada)
        })}
    </div>
  )
}
