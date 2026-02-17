import React, { useContext } from 'react'
import Sidebar from '../Components/Sidebar'

import { Outlet } from 'react-router-dom'
import { My_Context } from '../Context/Context'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'


function Home() {
  let {Toggle1}=useContext(My_Context)
  return (
    <>
    <section className="container-fluid">
    <div className="row">
    <Sidebar/>
   {
         Toggle1 
         ?
         <div className="col-lg-11 NavbarColGrandParent">
         <Navbar/>
         <Outlet/>
         </div>
         :
         <div className="col-lg-10 NavbarColGrandParent">
         <Navbar/>
         <Outlet/>
         </div>
       }

    </div>
    </section>
    <Footer/>
    </>
  )
}

export default Home