import React, { createContext, useState } from 'react'

export let My_Context=createContext()
function Context({children}) {

  let [Toggle1,setToggle1]=useState()

  return (
   <>
   
   <My_Context.Provider value={{Toggle1,setToggle1}}>
    {children}
   </My_Context.Provider>
   


   
   </>
  )
}

export default Context

