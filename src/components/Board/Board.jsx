import { Row } from './../Row/Row.jsx'
import './board.style.css'

export function Board({guesses, currentGuess, wordLength, solution}) {
    return (
        <div className="board">
            {
                guesses.map((guess, i) => {
                    const isCurrentGuess = i === guesses.findIndex(val => val == null);
                    return(
                        <Row guess = {isCurrentGuess ? currentGuess : guess ?? ''} wordLength = {wordLength}
                        isFinal = {!isCurrentGuess && guess != null} solution = {solution}/>
                    );
                })
            }
        </div>
    )
}