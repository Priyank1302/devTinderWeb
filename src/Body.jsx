import React from 'react'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import NavBar from './NavBar'

const Body = () => {
  return (
    <div>
        <NavBar/>
        {/* <Outlet/>any children roues of body like profile login will rneder here */}
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default Body