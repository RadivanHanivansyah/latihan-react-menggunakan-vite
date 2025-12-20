import { useState } from 'react'
import FormView from './Form'
import "./index.css"

function App() {
  const [count, setCount] = useState(0)

  return (
      <FormView/>
  )
}

export default App
