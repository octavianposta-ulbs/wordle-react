import React from 'react'
import './App.css'

function App() {
    const words = ['APPLE','BRAIN','CHAIR','DREAM','EARTH','FLOWN','GRASS','HOUSE','LIGHT','MOUTH','PLANT','ROUND','STAND','TRAIN','WATER'];
    const [randomWord] = React.useState(() => {
        return words[Math.floor(Math.random() * words.length)];
    });
    return (
        <div className="App">
            {randomWord}
        </div>
    )
}

export default App