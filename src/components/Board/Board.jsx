import React, {useEffect, useState} from 'react'
import { Row } from './../Row/Row.jsx'
import './board.style.css'

export function Board() {
    const WORD_LENGTH = 5;
    const words = ['APPLE','BRAIN','CHAIR','DREAM','EARTH','FLOWN','GRASS','HOUSE','LIGHT','MOUTH','PLANT','ROUND','STAND','TRAIN','WATER'];
    const [randomWord] = React.useState(() => {
        return words[Math.floor(Math.random() * words.length)];
    });
    const [guesses, setGuesses] = useState(Array(6).fill(null));
    const [currentGuess, setCurrentGuess]= useState('');
    useEffect(() => {
        const handleType = (event) =>{
            setCurrentGuess(oldGuess => (oldGuess + event.key).toUpperCase());
        };

        window.addEventListener('keydown', handleType);
        return ()=> window.removeEventListener('keydown', handleType);
    }, [])
    return (
        <div className="board">
            {
                guesses.map((guess, i) => {
                    const isCurrentGuess = i === guesses.findIndex(val => val == null);
                    return(
                        <Row guess = {isCurrentGuess ? currentGuess : guess ?? ''} wordLength = {WORD_LENGTH}/>
                    );
                })
            }
        </div>
    )
}