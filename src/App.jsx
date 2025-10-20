import { useState, createContext, useEffect } from 'react'
import MainLayout from './components/MainLayout/MainLayout'

export const MyContext = createContext()

function App() {
  
  const [bill, setBill] = useState('')
  const [tip, setTip] = useState('')
  const [custom, setCustom] = useState('')
  const [people, setPeople] = useState('')
  const [tipAmount, setTipAmount] = useState(0)
  const [totalAmount, setTotalAmount] = useState(0)

  function countTipAmount() {
    if (bill > 0 && tip > 0 && people > 0) {
      const result = (((bill * tip) / 100) / people).toFixed(2)
      setTipAmount(Number(result))
    
    }
    if (bill > 0 && custom > 0 && people > 0 ) {
      const result = (((bill * custom) / 100) / people).toFixed(2)
      setTipAmount(Number(result))
    }
  }
  
  function countTotalAmount() {
    if (bill > 0 && tipAmount > 0 && people > 0) {
      const result = ((bill / people) + tipAmount).toFixed(2)
      setTotalAmount(result)
    }
    if (bill > 0 && custom > 0 && people > 0 && tipAmount > 0) {
      const result = ((bill / people) + tipAmount).toFixed(2)
      setTotalAmount(result)
    }
  }
  useEffect(() => {
    async function count() {
      countTipAmount()
      countTotalAmount()
    }
    count()
  }, [bill, tip, people, tipAmount, custom])

  function reset() {
    setTipAmount(0)
    setTotalAmount(0)
    setPeople('')
    setBill('')
    setTip('')
    setCustom('')
  }

  return (
    <>
    <MyContext.Provider value={{bill, setBill, tip, setTip, people, setPeople, tipAmount, setTipAmount,
       countTipAmount, countTotalAmount, totalAmount, setTotalAmount, custom, setCustom, reset}}>
    <MainLayout/>
    </MyContext.Provider>
    </>
  )
}

export default App
