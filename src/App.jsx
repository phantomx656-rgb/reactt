import React from 'react'
import Header from './components/Header'
import Directions from './components/Osnovnie'
import Kompaniya from './components/Kompaniya'
import Doctor from './components/Doctor'
import Anonimniy from './components/Anonimnaya'


const App = () => {
  return (
    <div>
      <Header />
      <Directions />
      <Kompaniya />
      <Doctor />
      <Anonimniy />
      
    </div>
  )
}

export default App