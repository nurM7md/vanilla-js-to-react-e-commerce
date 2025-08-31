import React from 'react'
import NavBar from './NavBar'
import { Outlet } from 'react-router-dom'

const LayOut = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <NavBar />
      <main className="flex-grow pt-24">
        <Outlet /> 
      </main>
      
    </div>
  )
}

export default LayOut