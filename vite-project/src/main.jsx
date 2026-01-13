import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Counter } from './counter.jsx'
import ArrayOne from './ArrayOne.jsx'
import Blog from './components/Blog.jsx'
import OutPut from './OutPut.jsx'
import DropDown from './DropDown.jsx'
import NumberFeature from './NumberFeature.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App title="DayOne" content="FIRST DAY"/>
    <App title="DayTwo" content="SECOND DAY"/>
    <App title="DayThree" content="THIRD DAY"/>
    <Counter/>
    <ArrayOne/> */}

    {/* <OutPut/> */}
      {/* <DropDown/> */}
      <NumberFeature/>
  </StrictMode>,
)
