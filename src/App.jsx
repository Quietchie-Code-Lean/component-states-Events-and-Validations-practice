import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './components/counter.jsx'
import Activity from './components/Activity.jsx'
import Form from './components/form-act1.jsx'
import FormAct2 from './components/form-act2.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>useState and counters</h1>
      <div className="card">

        <Counter/>

        <Activity
            activityName="useState and Forms" 
            description="Validating a form with  an input state">
            <Form/>
        </Activity>

        <Activity
            activityName="Managing our form input states"
            description="Let's see how to store input data within useState variables">
            <FormAct2/>
        </Activity>

      </div>

      <p className="read-the-docs">
        useStates Practice ~ Using this space, because I have not finished my workspace yet
      </p>
    </>
  )
}

export default App
