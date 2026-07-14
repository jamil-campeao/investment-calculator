import { useState } from 'react'

import Header from "./components/Header.jsx";
import UserInput from "./components/UserInput.jsx";
import Results from "./components/Results.jsx";

function App() {
  const [initialInvestment, setInitialInvestment] = useState(10000)
  const [annualInvestment, setAnnualInvestment] = useState(1200)
  const [expectedReturn, setExpectedReturn] = useState(6)
  const [duration, setDuration] = useState(10)

  function handleChangeInitialInvestment(newValue){
    setInitialInvestment(+newValue)
  }

  function handleChangeAnnualInvestment(newValue){
    setAnnualInvestment(+newValue)
  }

  function handleChangeExpectedReturn(newValue){
    setExpectedReturn(+newValue)
  }

  function handleChangeDuration(newValue){
    if (newValue < 1) return
    setDuration(+newValue)
  }

  return (
    <>
      <Header/>
      <UserInput 
        onChangeInitialInvestment={handleChangeInitialInvestment}
        onChangeAnnualInvestment={handleChangeAnnualInvestment}
        onChangeExpectedReturn={handleChangeExpectedReturn}
        onChangeDuration={handleChangeDuration}
        initialInvestment={initialInvestment}
        annualInvestment={annualInvestment}
        expectedReturn={expectedReturn}
        duration={duration}
        />
      <Results 
        initialInvestment={initialInvestment}
        annualInvestment={annualInvestment}
        expectedReturn={expectedReturn}
        duration={duration}
        />
    </>
  )
}

export default App
