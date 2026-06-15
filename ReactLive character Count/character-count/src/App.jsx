import React, { useState } from 'react'
import CharacterInput from './assets/components/CharacterInput'
import CharacterStats from './assets/components/CharacterStats'
import "./App.css"
const App = () => {
    const [text,setText] = useState("")
  return (
    <div className='container'>
      <h1>Live Character Count</h1>
<CharacterInput text={text} setText={setText}/>
<CharacterStats text={text}/>

    </div>
  )
}

export default App