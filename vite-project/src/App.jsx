// import { useState } from 'react'
import './App.css'

function App(properties) {
  const {title, content} = properties;
  return (
    <>
      <div className='card-div'>
        <h1 className='card-h1'>{title}</h1>
        <p className='card-p'>{content}</p>
      </div>
      
    </>
  )
}

export default App
