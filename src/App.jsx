import React from 'react'

import Home from './Pages/Home'
import { ToastContainer } from 'react-toastify'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
    <div className=''>
    <Home />
    </div>
    <ToastContainer />
    <Footer />
    </>
  )
}

export default App