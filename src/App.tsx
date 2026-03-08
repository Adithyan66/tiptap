import { useState } from 'react'
import './App.css'
import TipTapEditor from './editor/TipTapEditoe'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <TipTapEditor/>
    </>
  )
}

export default App
