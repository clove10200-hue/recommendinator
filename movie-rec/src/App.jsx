import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { AuthButtons } from './components/Auth.jsx'
import { apiCall } from '../services/APIService.js'

function App() {
  const apiArray = [""];

  function doubleFunction(){
    const apiResults = apiCall(apiArray)
    console.log(apiResults)
  }

  return (
    <>
      <div>
        <AuthButtons />
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => doubleFunction(apiArray)}>
          Search!
        </button>
      </div>
    </>
  )
}

export default App
