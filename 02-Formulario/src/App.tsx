import { useState } from 'react'
import './App.css'

function App() {

  const [text, setText] = useState('')

  return (
    <>
      <input type="text" 
      placeholder='Escribe algo...'
      value={text}
      onChange={(e) => setText(e.target.value)}
      />

      <div className='boxText'>{text}</div>
    </>
  )
}

export default App
