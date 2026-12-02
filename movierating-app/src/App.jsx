import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import View from './components/View'
import Form from './components/Form'
import Navbar from './components/Navbar'
import Home from './components/Home'

function App() {
  

  return (
    <>
      

      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={ <Home/>}></Route>
        <Route path='/add' element={ <Form/>}></Route>
        <Route path='/edit/:id' element={ <Form/>}></Route>
        <Route path='/view' element={ <View/>}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
