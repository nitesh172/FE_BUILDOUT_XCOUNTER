import { useState } from "react"
import "./App.css"

function App() {
  const [value, setValue] = useState(0)

  const increment = () => setValue(value + 1)
  const decrement = () => setValue(value - 1)

  return (
    <>
      <h1>Counter App</h1>
      <div>Count: {value}</div>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </>
  )
}

export default App
