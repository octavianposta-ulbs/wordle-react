import React, {useEffect, useState} from "react";
import { Board } from "../Board/Board.jsx"
import './game.style.css'

export function Game(){
    const WORD_LENGTH = 5;
    const words = ['APPLE','BRAIN','CHAIR','DREAM','EARTH','FLOWN','GRASS','HOUSE','LIGHT','MOUTH','PLANT','ROUND','STAND','TRAIN','WATER'];
    const [randomWord] = React.useState(() => {
        return words[Math.floor(Math.random() * words.length)];
    });

    const [guesses, setGuesses] = useState(Array(6).fill(null));
    const [currentGuess, setCurrentGuess]= useState('');
    const [isGameOver, setIsGameOver] = useState(false);

    useEffect(() => {
        const handleType = (event) =>{
            if(isGameOver){
                return;
            }

            if(event.key === ' '){
                return;
            }

            if(event.key === 'Enter'){
                if(currentGuess.length !== WORD_LENGTH){
                    return;
                }

                const newGuesses = [...guesses];
                newGuesses[guesses.findIndex(val => val == null)] = currentGuess;
                setGuesses(newGuesses);
                setCurrentGuess('');

                const isCorrect = randomWord === currentGuess;
                if(isCorrect){
                    setIsGameOver(true);
                }
            }

            if(event.key === 'Backspace'){
                setCurrentGuess(currentGuess.slice(0, -1));
                return;
            }

            if (!/^[a-zA-Z]$/.test(event.key)){
                return;
            }

            if(currentGuess.length >= WORD_LENGTH){
                return;
            }

            setCurrentGuess(oldGuess => (oldGuess + event.key).toUpperCase());
        };

        window.addEventListener('keydown', handleType);
        return ()=> window.removeEventListener('keydown', handleType);
    }, [currentGuess, guesses, isGameOver, randomWord])
    return (
        <div className="game">
            <h1>Wordly</h1>
            <Board guesses={guesses} currentGuess={currentGuess}
                   wordLength={WORD_LENGTH} solution={randomWord}/>
        </div>
    )
}