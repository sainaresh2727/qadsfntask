import React from 'react'
import {BrowserRouter, Route, Routes} from'react-router-dom'
import Home from './Pages/Home'
import Context from './Context/Context'
import Team from './Components/Team'
import Faqs from './Components/Faqs'
import Analytics from './Components/Analytics'
import Job from './Components/Job'


function App() {
  return (
    <>
    <BrowserRouter>
    <Context>
    <Routes>
   
   <Route path='/' element={<Home/>}>
   <Route path='Team' element={<Team/>}/>
   <Route path='Faqs' element={<Faqs/>}/>
   <Route path='Analytics' element={<Analytics/>}/>
   <Route path='Job' element={<Job/>}/>
   </Route>
    
    </Routes>
    </Context>
    </BrowserRouter>
    </>
  )
}

export default App