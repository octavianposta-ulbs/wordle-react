import './row.style.css'

export function Row({guess, wordLength, isFinal, solution}){
    const tiles = [];

    for(let i = 0; i < wordLength; i++){
        const char = guess[i];
        let className = 'tile';
        if(isFinal){
            if(char === solution[i]){
                className += ' correct';
            }else if(solution.includes(char)){
                className += ' close';
            }else{
                className += ' wrong';
            }
        }
        tiles.push(<div className = {className} key={i}>{char}</div>)
    }
    return (
        <div className="row">
            {tiles}
        </div>
    )
}