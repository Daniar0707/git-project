import { useState } from 'react'

import './App.css'

function App() {
  
  const [count, setCount] = useState(0)

  function increase(){
    setCount(count + 1)

  }
  return (
    <>
    <div className='container'>
      <h1>React useState Lesson</h1>
      <div className='card'>
        <h2>Счетчик</h2>
        <p className='big'>(count)</p>
        <button onClick={increase}>+1</button>
      </div>
    </div>
    </>
  )
}

export default App
