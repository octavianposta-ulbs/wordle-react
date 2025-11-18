import React, { useState } from 'react'
import { Row } from './../Row/Row.jsx'
import './board.style.css'

export function Board() {
    const words = ['APPLE','BRAIN','CHAIR','DREAM','EARTH','FLOWN','GRASS','HOUSE','LIGHT','MOUTH','PLANT','ROUND','STAND','TRAIN','WATER'];
    const [randomWord] = React.useState(() => {
        return words[Math.floor(Math.random() * words.length)];
    });
    const [guesses, setGuesses] = useState(Array(6).fill(null));
    return (
        <div className="board">
            {
                guesses.map(guess => {
                    return(
                        <Row guess = {guess ?? ''} wordLength = {5}/>
                    );
                })
            }
        </div>
    )
}