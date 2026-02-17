import React, { useState } from 'react'
import BgImg1 from '../assets/Images/bg1.jpg' 
import BgImg2 from '../assets/Images/bg2.jpg' 
import BgImg3 from '../assets/Images/bg3.jpg' 
import BgImg4 from '../assets/Images/bg4.jpg' 
import BgImg5 from '../assets/Images/bg5.jpg' 
import BgImg6 from '../assets/Images/bg6.jpg' 
import BgImg8 from '../assets/Images/bg8.jpg' 
import BgImg9 from '../assets/Images/bg9.jpg' 
import BgImg10 from '../assets/Images/bg10.jpg' 
import BgImg11 from '../assets/Images/bg11.jpg' 
import BgImg12 from '../assets/Images/bg12.jpg' 
import BgImg13 from '../assets/Images/bg13.jpg' 

import Mem1 from '../assets/Images/Mem1.jpg'

import Mem3 from '../assets/Images/Mem3.jpg'
import Mem4 from '../assets/Images/Mem4.jpg'
import Mem6 from '../assets/Images/Mem5.jpg'
import Mem8 from '../assets/Images/Mem8.jpg'
import Mem9 from '../assets/Images/Mem9.jpg'
import Mem10 from '../assets/Images/Mem10.jpg'


import UserImage from '../assets/Images/Userimage.png'

import GalleryIcon from '../assets/Images/GalleryIcon.png'

import imageCompression  from 'browser-image-compression'

function Team() {
  let TeamArray=[
    {
        id:1,
        bgImg:BgImg1,
        Img:Mem1,
        Name:"Nancy Martino",
        Position:"Team Lead and Hr",
        Projects:200,
        Task:300
    },
    {
        id:2,
        bgImg:BgImg2,
        Name:"Henry Baird",
        Position:"Full stack developer",
        Projects:150,
        Task:200,
        Initial:"HB"
    },
    {
        id:3,
        bgImg:BgImg3,
        Img:Mem3,
        Name:"Frank Hook",
        Position:"Project Manager",
        Projects:400,
        Task:500
    },
     {
        id:4,
        bgImg:BgImg4,
        Img:Mem4,
        Name:"Leodass",
        Position:"UI & UX Designer",
        Projects:100,
        Task:180
    },
    {
        id:5,
        bgImg:BgImg5,
        Name:"Megan Elmore",
        Position:"Team Lead and Web Developer",
        Projects:150,
        Task:200,
        Initial:"ME"
    },
    {
        id:6,
        bgImg:BgImg6,
        Name:"Alixa Bliss",
        Position:"Backend Developer",
        Projects:110,
        Task:220,
        Img:Mem6,
    },
    {
        id:7,
        bgImg:BgImg8,
        Name:"Natan Cole",
        Position:"Frontend Developer",
        Projects:180,
        Task:290,
        Initial:"ME"
    },
     {
        id:8,
        bgImg:BgImg9,
        Name:"Paige",
        Position:"Java Developer",
        Projects:180,
        Task:290,
        Img:Mem8
    },
    {
        id:9,
        bgImg:BgImg10,
        Name:"Roman Reings",
        Position:"Python Developer",
        Projects:180,
        Task:290,
        Initial:"RR"
    },
    {
        id:10,
        bgImg:BgImg11,
        Name:"Lara Marry",
        Position:"Data Analyst",
        Projects:220,
        Task:320,
        Img:Mem9
    },
    {
        id:11,
        bgImg:BgImg12,
        Name:"Nikki Walmed",
        Position:"Digital Marketing",
        Projects:120,
        Task:130,
        Img:Mem10
    },
     {
        id:12,
        bgImg:BgImg13,
        Name:"John Cena",
        Position:"Graphic Designer",
        Projects:170,
        Task:300,
        Initial:"JC"
    },

  ]
  let [ProfileImg,setProfileImg]=useState("")
  async function ImagesConvert(e) {
  const file = e.target.files[0];

  if (!file) return;

  try {
    const options = {
      maxSizeMB: 0.5,
      maxWidthOrHeight: 800,
      useWebWorker: true,
    };

    const compressedFile = await imageCompression(file, options);

    const imageUrl = URL.createObjectURL(compressedFile);

    setProfileImg(imageUrl);

  } catch (error) {
    console.log(error);
  }
}

  return (
    <>
    <div className='TeamBraedCum' id='TeamBraedCum'>
    <h6 className='my-auto'>TEAM</h6>
    
    <div className='breadcrumb Breadcmcontent' id='Breadcmcontent'>
    <p className='my-auto breadcrumb-item ' style={{color:"black"}}>Pages</p>
    <p className='my-auto breadcrumb-item' style={{color:"blue"}}>Team</p>
    </div>
    </div>
   
    <div className="mt-3">
    <div id='TeamDiv1sec'>
    <div id='TeamInput'>
    <div className='input-group'>
    <input type="text" className='form-control' placeholder='Search For Name or Designation...'/>
    <span className='input-group-text'><i class="fa-solid fa-magnifying-glass"></i></span>
    </div>
    </div>

    <div id='AddmemSec'>
    <i class="fa-solid fa-compress"></i>
    <i class="fa-solid fa-bars"></i>
    <button className='btn btn-success' data-bs-toggle='modal' data-bs-target='#TeamModal'>Add Members</button>
    </div>

    </div>
    </div>

    <div className="mt-32 p-3">
    <div className="row">
    {
    TeamArray.map((x,y)=>{
    return(<>
    <div className="col-lg-4 mt-3" id='TeamCol' key={x.id}>
    <div className="card" id='TeamCard'>
    <div id='TeambgImage'>
    <img src={x.bgImg} alt="" />
    </div>
    <div className="card-body" id='TeamCardBody'>
    
    <div id='ProfileImage'>
    {
        x.Img
        ?
        <img src={x.Img} alt="" />
        :
        <h4 className='mt-2'>{x.Initial.toUpperCase()}</h4>
    }
    </div>

    <div className='text-center'>
    <h6 className='mb-0'>{x.Name}</h6>
    <p style={{color:"#8686ac"}}>{x.Position}</p>
    </div>

    <div className="projectTaskParent">
    <div id='ProjectsTaks'>
    
    <div className='text-center'>
    <h6 className='mb-0'>{x.Projects}</h6>
    <p  style={{color:"#8686ac"}}>Projects</p>
    </div>
    <div>
    <h6 className='text-center mb-0'>{x.Task}</h6>
    <p  style={{color:"#8686ac"}}>Tasks</p>
    </div>

    </div>
    </div>
    
    <div>
    <button className='btn btn-info w-100'>View Profile</button>
    </div>

    </div>
    </div>
    </div>
    </>)
        })
    }
    </div>
    </div>


    {/* MODAL  */}
    <div className="modal fade" id="TeamModal">
    <div className="modal-dialog">
    <div className="modal-content">
    <div className="modal-header">
    <h5  className="modal-title">ADD MEMBERS</h5>
    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
    </div>
    <div className="modal-body">
    
    <form id='Addmembersform'>

    <div id='ImageParent'className='d-flex justify-content-center'>
    <div id='AddImage'>
    <img src={ ProfileImg.length===0
        ?
        UserImage
        :
        ProfileImg}/>
    </div>
    <div id='Uplaodimg2'>
    <input type="file" hidden  id='UplaodImageFile' onChange={(e)=>ImagesConvert(e)}/>
    <label htmlFor="UplaodImageFile">
    <img src={GalleryIcon} alt="" />
    </label>
    </div>
    </div>
    
    <div>
    <label htmlFor="">Name</label>
    <input type="text" className='form-control mt-3' placeholder='Enter Name'/>
     </div>
     <div>
    <label htmlFor="">Deignation</label>
    <input type="text" className='form-control mt-3' placeholder='Enter Designation' />
     </div>
    </form>

    </div>
    <div className="modal-footer">
    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
    <button type="button" className="btn btn-primary">ADD</button>
    </div>
    </div>
    </div>
    </div>
    </>
  )
}

export default Team