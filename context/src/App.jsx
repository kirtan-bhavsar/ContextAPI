// import { useState } from 'react'
import './App.css'
import UserContextProvider from './context/UserContextProvider'
import Profile from './components/Profile'
import Login from './components/Login'

function App() {

  return (
    <>
      <UserContextProvider>
      <h1>Learning Context API</h1>
      <Login></Login>
      <Profile></Profile>
      </UserContextProvider>
    </>
  )
}

export default App
