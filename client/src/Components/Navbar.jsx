import React, { useContext } from 'react'
import { My_Context } from '../Context/Context'
import ProfileImg from '../assets/Images/image.png'

function Navbar() {
  let {Toggle1,setToggle1}=useContext(My_Context)
  return (
    <>
    <div id='RowFalse' className=' position-sticky top-0'>
    <div id='BarInput'>
    <div id='BarIcon'>

        {
        Toggle1
        ?
        <i class="fa-solid fa-arrow-right-long" onClick={()=>setToggle1(false)} ></i>
        :
       <i class="fa-solid fa-bars" onClick={()=>setToggle1(true)}></i>
        }
    
      
    </div>
    
    <div id='Input1'>
    <input type="text" className='form-control' placeholder='Search Here...' />
    </div>
    </div>

    <div id='Icons2'>
    <i class="fa-regular fa-moon"></i>
    <i class="fa-solid fa-grip"></i>
    <i class="fa-solid fa-bag-shopping"></i>
    <i class="fa-solid fa-compress"></i>
    <i class="fa-regular fa-bell"></i>
    </div>

    <div id='Profile'>
    
    <div id='ImgHW'>
    <img src={ProfileImg} alt="" />
    </div>

    <div id='NameFound' className='text-center'>
    <p className='mb-0 text-dark'>Sainareshkumar</p>
    <p className='Founder'>Founder</p>
    </div>

     </div>

      </div>
     
    </>
  )
}

export default Navbar