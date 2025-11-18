import './row.style.css'

export function Row({guess,wordLength}){
    const tiles = [];

    for(let i = 0; i < wordLength; i++){
        const char = guess[i];
        tiles.push(<div className = "tile" key={i}>{char}</div>)
    }
    return (
        <div className="row">
            {tiles}
        </div>
    )
}