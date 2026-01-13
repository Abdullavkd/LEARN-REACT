
import './App.css'
import Counter from './components/Counter'
import MultiplicationTwo from './components/MultiplicationTwo'
import CountProvider from './providers/CountProvider'
import MultiplicationProvider from './providers/MultipleProvider'

function App() {

  return (
    <>
      <MultiplicationProvider>
        <MultiplicationTwo/>
      </MultiplicationProvider>
      {/* <CountProvider>
        <MultiplicationTwo/>
        <Counter/>
      </CountProvider> */}
    </>
  )
}

export default App
