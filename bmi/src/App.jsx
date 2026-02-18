import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Bmi from './Bmi.jsx'
import './Bmi.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <h1>BMI Calculator</h1>
        <p>Calculate your Body Mass Index (BMI)</p>
      </div>
      <Bmi />
    </>
  )
}

export default App
