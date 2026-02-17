import React from 'react'

import Company1 from '../assets/Images/Comapny1.png'
import Company2 from '../assets/Images/Company2.png'
import Company3 from '../assets/Images/Company3.png'
import Company4 from '../assets/Images/Company4.png'
import Company5 from '../assets/Images/Company5.png'

import WorldMap from '../assets/Images/Worldmap.avif'

function Job() {
  return (
    <>
    <div className='TeamBraedCum' id='TeamBraedCum'>
    <h6 className='my-auto'>JOB DASHBOARD</h6>
    
    <div className='breadcrumb Breadcmcontent' id='Breadcmcontent'>
    <p className='my-auto breadcrumb-item ' style={{color:"black"}}>Dashboard</p>
    <p className='my-auto breadcrumb-item' style={{color:"blue"}}>Job</p>
    </div>
    </div>

    <div className='container p-3'>
    <div className="row" id='JobsAppliedRow'>
    <div className="col-lg-6" id='JobDashboardCol'>
    <div className='JobHistory'>
    <h6>JOBS HISTORY</h6>
    </div>
    <div className='BorderBottom'></div>
   <div style={{height:"30px"}} className='mt-4'>
   <div className="progress">
  <div className="progress-bar bg-primary" role="progressbar" style={{width:"25%"}}></div>
  <div className="progress-bar bg-success" role="progressbar" style={{width:"30%"}}></div>
  <div class="progress-bar bg-warning" role="progressbar" style={{width:"20%"}}></div>
  <div class="progress-bar bg-secondary" role="progressbar" style={{width:"20%"}}></div>
  <div class="progress-bar bg-info" role="progressbar" style={{width:"20%"}}></div>
  <div class="progress-bar bg-danger" role="progressbar" style={{width:"20%"}}></div>
 </div>
 </div>
 <div>
 <table className='table'>
 <tbody>
 <tr>
 <td><div className='JobApplcolor1 bg-primary'></div></td>
 <td className='SmallfontAppJob'>TOTAL JOBS</td>
 <td className='SmallfontAppJob'>36,894</td>
 <td>98%</td>
 </tr>
 <tr>
 <td><div className='JobApplcolor1 bg-success'></div></td>
 <td className='SmallfontAppJob'>APPLIED JOBS</td>
 <td className='SmallfontAppJob'>36,554</td>
 <td>95%</td>
 </tr>
  <tr>
 <td><div className='JobApplcolor1 bg-warning'></div></td>
 <td className='SmallfontAppJob'>NEW JOBS</td>
 <td className='SmallfontAppJob'>32,254</td>
 <td>85%</td>
 </tr>
  <tr>
 <td><div className='JobApplcolor1 bg-secondary'></div></td>
 <td className='SmallfontAppJob'>INTERVIEW</td>
 <td className='SmallfontAppJob'>5,024</td>
 <td>78%</td>
 </tr>
 <tr>
 <td><div className='JobApplcolor1 bg-info'></div></td>
 <td className='SmallfontAppJob'>HIRED</td>
 <td className='SmallfontAppJob'>3,924</td>
 <td>75%</td>
 </tr>
 <tr>
 <td><div className='JobApplcolor1 bg-danger'></div></td>
 <td className='SmallfontAppJob'>REJECTED</td>
 <td className='SmallfontAppJob'>1,024</td>
 <td className='SmallfontAppJob'>45%</td>
 </tr>
 </tbody>
 </table>
 </div>
   </div>
   <div className="col-lg-6" id='JobDashboardCo2'>
   <div id='FeaturedCom1div'>
   <h6>FEATURED COMPANIES</h6>
   <p>View All Companies</p>
   </div>
   <div className='BorderBottom'></div>
   <div className=' table mt-4' id='TableParetCF'>
   <table className='table'>
   <tbody>
   <tr className=''>
   <td><img src={Company1} className='ComapanyImage'/></td>
   <td className='FontSizesmall'>Force Medicines</td>
   <td className='FontSizesmall'><i class="fa-solid fa-location-crosshairs"></i> Cullera, Spain</td>
   <td className='SocialMediaFC'>
   <i class="fa-brands fa-facebook-f"></i>
   <i class="fa-brands fa-instagram"></i>
   <i class="fa-brands fa-chrome"></i>
   <i class="fa-brands fa-twitter"></i>
   </td>
   <td className='FontSizesmall'>View More</td>
   </tr>
   <tr>
   <td><img src={Company2} className='ComapanyImage'/></td>
   <td className='FontSizesmall'>Syntyce Solutions</td>
   <td className='FontSizesmall'><i class="fa-solid fa-location-crosshairs"></i>  Mughairah, UA</td>
   <td className='SocialMediaFC'>
   <i class="fa-brands fa-facebook-f"></i>
   <i class="fa-brands fa-instagram"></i>
   <i class="fa-brands fa-chrome"></i>
   <i class="fa-brands fa-twitter"></i>
   </td>
   <td className='FontSizesmall'>View More</td>
   </tr>
   <tr>
   <td><img src={Company3} className='ComapanyImage'/></td>
   <td className='FontSizesmall'>
    Moetic Fashion</td>
   <td className='FontSizesmall'><i class="fa-solid fa-location-crosshairs"></i>  Mughairah, UA</td>
   <td className='SocialMediaFC'>
   <i class="fa-brands fa-facebook-f"></i>
   <i class="fa-brands fa-instagram"></i>
   <i class="fa-brands fa-chrome"></i>
   <i class="fa-brands fa-twitter"></i>
   </td>
   <td className='FontSizesmall'>View More</td>
   </tr>
    <tr>
   <td><img src={Company5} className='ComapanyImage'/></td>
   <td className='FontSizesmall'>
  Meta4Systems</td>
   <td className='FontSizesmall'><i class="fa-solid fa-location-crosshairs"></i>  Germany</td>
   <td className='SocialMediaFC'>
   <i class="fa-brands fa-facebook-f"></i>
   <i class="fa-brands fa-instagram"></i>
   <i class="fa-brands fa-chrome"></i>
   <i class="fa-brands fa-twitter"></i>
   </td>
   <td className='FontSizesmall'>View More</td>
   </tr>
   <tr>
   <td><img src={Company3} className='ComapanyImage'/></td>
   <td className='FontSizesmall'>
  Lexus System</td>
   <td className='FontSizesmall'><i class="fa-solid fa-location-crosshairs"></i> Italy</td>
   <td className='SocialMediaFC'>
   <i class="fa-brands fa-facebook-f"></i>
   <i class="fa-brands fa-instagram"></i>
   <i class="fa-brands fa-chrome"></i>
   <i class="fa-brands fa-twitter"></i>
   </td>
   <td className='FontSizesmall'>View More</td>
   </tr>
    <tr>
   <td><img src={Company2} className='ComapanyImage'/></td>
   <td className='FontSizesmall'>
  LSA Techno System</td>
   <td className='FontSizesmall'><i class="fa-solid fa-location-crosshairs"></i> Italy</td>
   <td className='SocialMediaFC'>
   <i class="fa-brands fa-facebook-f"></i>
   <i class="fa-brands fa-instagram"></i>
   <i class="fa-brands fa-chrome"></i>
   <i class="fa-brands fa-twitter"></i>
   </td>
   <td className='FontSizesmall'>View More</td>
   </tr>
   </tbody>
   </table>
   </div>
   </div>
   </div>
    </div>

    <div className='InviteFrndsParent'>
    <div id='InviteFrndsDiv1'>
    <div id='GiftIcon'>
    <i class="fa-solid fa-gift"></i>
    </div>
    <div id='InvitefrndsContent'>
    <h6>Invite Your Friends to Velzon </h6>
    <p>Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally.</p>
    </div>
    </div>
    <div id='InviteFrndsButton' className='mt-4'>
    <button>Inivite Friends</button>
    </div>
    </div>

    <div id='RecentApplicantsParent' className='mt-5'>
    <div id='RecentApplicantsParentDiv1'>
    <h6>Recent Applicants</h6>
    <p>Generate Report</p>
    </div>
    <div className="BorderBottom"></div>
    <div className=''>
    <table id='RecentApplicantsTable' className='table'>
    <thead className='Headcolor'>
    <tr>
    <th>ID</th>
    <th>Candidate Name</th>
    <th>Designation</th>
    <th>Rate/hr</th>
    <th>Location</th>
    <th>Type</th>
    <th>Rating</th>
    </tr>
    </thead>
    <tbody>
    <tr>
    <td>#VZ2112</td>
    <td>Nicholas Bell</td>
    <td>Assistant/Store Keeper</td>
    <td>$109.00</td>
    <td>Calirfonia,Us</td>
    <td ><p className='FullTime'>Full Time</p></td>
    <td>5.0 <span className='SmallerRating'>(245 Rating)</span></td>
    </tr>
    <tr>
    <td>#VY2113</td>
    <td>Leodas</td>
    <td>Education Training</td>
    <td>$110.00</td>
    <td>Kashmir,India</td>
    <td ><p className='Freelancer'>Freelancer</p></td>
    <td>4.5 <span className='SmallerRating'>(645 Rating)</span></td>
    </tr>
    <tr>
    <td>#VB2144</td>
    <td>John Cena</td>
    <td>Graphic Designer</td>
    <td>$100.00</td>
    <td>France</td>
    <td ><p className='Parttime'>Part Time</p></td>
    <td>4.9 <span className='SmallerRating'>(120 Rating)</span></td>
    </tr>
    <tr>
    <td>#VZ2664</td>
    <td>Tom Cole</td>
    <td>UI & UX Designer</td>
    <td>$102.00</td>
    <td>France</td>
    <td ><p className='FullTime'>Full Time</p></td>
    <td>3.9 <span className='SmallerRating'>(101 Rating)</span></td>
    </tr>
    <tr>
    <td>#VZ2664</td>
    <td>John Micheal</td>
    <td>Full Stack Developer</td>
    <td>$105.00</td>
    <td>London</td>
    <td ><p className='Freelancer'>Freelancer</p></td>
    <td>5.9 <span className='SmallerRating'>(600 Rating)</span></td>
    </tr>
    <tr>
    <td>#VZ1114</td>
    <td>James Faulker</td>
    <td>Front end Developer</td>
    <td>$90.00</td>
    <td>Belgium</td>
    <td ><p className='Freelancer'>Freelancer</p></td>
    <td>3.9 <span className='SmallerRating'>(390 Rating)</span></td>
    </tr>
     <tr>
    <td>#VZ2214</td>
    <td>Adam Smith</td>
    <td>Back end Developer</td>
    <td>$95.00</td>
    <td>Italy</td>
    <td ><p className='FullTime'>Full Time</p></td>
    <td>3.8 <span className='SmallerRating'>(320 Rating)</span></td>
    </tr>
     <tr>
    <td>#VZ12435</td>
    <td>David Warner</td>
    <td>Java Full Stack Developer</td>
    <td>$120.00</td>
    <td>Canada</td>
    <td ><p className='FullTime'>Full Time</p></td>
    <td>4.1 <span className='SmallerRating'>(500 Rating)</span></td>
    </tr>
    <tr>
    <td>#VZ24435</td>
    <td>Brock Lenser</td>
    <td>Python Developer</td>
    <td>$80.00</td>
    <td>Buthan</td>
    <td ><p className='Parttime'>Part Time</p></td>
    <td>3.1 <span className='SmallerRating'>(200 Rating)</span></td>
    </tr>
    </tbody>
    </table>
    </div>
    </div>

    <div id='WorldMapParentDiv'>
    <div id='ViewLocationDiv1'>
    <h6>Jobs View Location</h6>
    <p>Export Report</p>
    </div>
    <div className="BorderBottom"></div>
    <div id='WorldMap'>
    <img src={WorldMap} alt="" />
    </div>
    
    <div className='p-4' id='MapPercentageParent'>
    <div>
    <p className='PercentageMap'><span>Canada</span><span>30%</span></p>
    <div className="progress mt-2">
    <div className="progress-bar progress-bar-striped" role="progressbar" style={{width:"15%"}}></div>
    </div>
    </div>
    <div>
    <p className='PercentageMap'><span>Usa</span><span>40%</span></p>
    <div className="progress mt-2">
    <div className="progress-bar progress-bar-striped bg-success" role="progressbar" style={{width:"25%"}}></div>
    </div>
    </div>
     <div>
    <p className='PercentageMap'><span>London</span><span>55%</span></p>
    <div className="progress mt-2">
    <div className="progress-bar progress-bar-striped bg-secondary" role="progressbar" style={{width:"55%"}}></div>
    </div>
    </div>
    <div>
    <p className='PercentageMap'><span>Russia</span><span>85%</span></p>
    <div className="progress mt-2">
    <div className="progress-bar progress-bar-striped bg-info" role="progressbar" style={{width:"85%"}}></div>
    </div>
    </div>
    <div>
    <p className='PercentageMap'><span>India</span><span>95%</span></p>
    <div className="progress mt-2">
    <div className="progress-bar progress-bar-striped bg-danger" role="progressbar" style={{width:"95%"}}></div>
    </div>
    </div>
    </div>
    </div>

    </>
  )
}

export default Job