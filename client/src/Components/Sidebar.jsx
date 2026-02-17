import React, { useContext } from 'react'
import { My_Context } from '../Context/Context'
import { Link } from 'react-router-dom'
import BrandImg from '../assets/Images/Velzonimg.png'

function Sidebar() {
  let {Toggle1,setToggle1}=useContext(My_Context)
  return (
  <>
  {
    Toggle1 
    ?
    <div className="col-lg-1 pt-4" id='SideBarSm'>
    <div id='BrandNameSm' className='mx-auto' >
    <img src={BrandImg} alt="" style={{height:"30px"}} />
    </div>
  <div id='Icons27' className='mb-2 mt-4'>
  
  {/* DASHBOARD */}
  <div className='HoverEffectDashboard'>
  <i className="fa-solid fa-gauge"></i>
  <div id='DashboardHoverDiv'> 
  <p className='d-flex justify-content-between align-content-center gap-2'>Dashboards <span>▼</span></p>
  <div className='LinkColmn mt-3'>
  <Link className='Link' to={'Analytics'}>- Analytics</Link>
  <Link className='Link'>- CRM</Link>
  <Link className='Link'>- Ecommerce</Link>
  <Link className='Link'>- Crypto</Link>
  <Link className='Link'>- Projects</Link>
  <Link className='Link'>- NFT</Link>
  <Link className='Link' to={'Job'}>- Job</Link>
  <Link className='Link'>- Blog</Link>
  </div>
  </div>
  </div>
  
  {/* APPS */}
  <div className='HoverEffectApps'>
 <i className="fa-solid fa-compress"></i>
  <div id='AppsHoverDiv'> 
  <p className='d-flex justify-content-between align-content-center gap-2'>Apps <span>▼</span></p>
  <div className='LinkColmn mt-3'>
   <Link className='Link'>- Calender</Link>
  <Link className='Link'>- Chat</Link>
  <Link className='Link'>- Email</Link>
  <Link className='Link'>-Ecommerce</Link>
  <Link className='Link'>- Projects</Link>
  <Link className='Link'>- Tasks</Link>
  <Link className='Link'>- CRM</Link>
  <Link className='Link'>- Crypto</Link>
  <Link className='Link'>- Invoices</Link>
  <Link className='Link'>- Invoices</Link>
  {/* <Link className='Link'>- NFT Marketplace</Link> */}
  <Link className='Link'>- File Manager</Link>
  <Link className='Link'>- To Do</Link>
  <Link className='Link'>- Jobs</Link>
  <Link className='Link'>- API Key</Link>
  </div>
  </div>
  </div>
    
  {/* LAYOUTS */}
  <div className='HoverEffectLayouts'>
   <i class="fa-solid fa-grip"></i>
  <div id='LayoutsHoverDiv'> 
  <p className='d-flex justify-content-between align-content-center gap-2'>Layout <span>▼</span></p>
  <div className='LinkColmn mt-3'>
  <Link className='Link'>- Horizontal</Link>
  <Link className='Link'>- Detached</Link>
  <Link className='Link'>- Two Column</Link>
  <Link className='Link'>- Hovered</Link>
  </div>
  </div>
  </div>
  
  {/* AUTENTICATION */}
  <div className='HoverEffectAutentication'>
   <i className="fa-solid fa-user"></i>
  <div id='AutenticationHoverDiv'> 
  <p className='d-flex justify-content-between align-content-center gap-2'>Autentication <span>▼</span></p>
  <div className='LinkColmn mt-3'>
  <Link className='Link'><span>-</span> Sign In</Link>
  <Link className='Link'>- Sign Up</Link>
  <Link className='Link'>- Password Reset</Link>
  <Link className='Link'>- Password Create</Link>
  <Link className='Link'>- Lockscreen</Link>
  <Link className='Link'>- Log Out</Link>
  {/* <Link className='Link'>- Success Message</Link> */}

  <Link className='Link'>- Errors</Link>
  </div>
  </div>
  </div>
  
   {/* PAGES */}
   <div className='HoverEffectUser'>
   <i className="fa-solid fa-clipboard"></i>
  <div id='UserHoverDiv'> 
  <p className='d-flex justify-content-between align-content-center gap-2'>Pages<span>▼</span></p>
  <div className='LinkColmn mt-3'>
  <Link className='Link'>Starter</Link>
  <Link className='Link'>Profile</Link>
  <Link className='Link' to={'Team'}>Team</Link>
  <Link className='Link' to={'Faqs'}>FAQs</Link>
  <Link className='Link'>Pricing</Link>
  <Link className='Link'>Gallery</Link>
  <Link className='Link'>Maintaince</Link>
  <Link className='Link'>Coming Soon</Link>
  <Link className='Link'>Site Map</Link>
  <Link className='Link'>Search Result</Link>
  <Link className='Link'>Privacy Policy</Link>
  <Link className='Link'>Blogs</Link>
  </div>
  </div>
  </div>

  {/* ROCKET */}
  <div className='HoverEffectLanding'>
   <i className="fa-solid fa-rocket"></i>
  <div id='LandingHoverDiv'> 
  <p className='d-flex justify-content-between align-content-center gap-2'>Landing<span>▼</span></p>
  <div className='LinkColmn mt-3'>
  <Link className='Link'>- One Page</Link>
  <Link className='Link'>- NFT Landing</Link>
  <Link className='Link'>- Job</Link>
  </div>
  </div>
  </div>

  {/* BASEUI */}
  <div className='HoverEffectBaseUi'>
  <i className="fa-solid fa-cube"></i>
  <div id='BaseUiHoverDiv'> 
  <p className='d-flex justify-content-between align-content-center gap-2'>Base ui<span>▼</span></p>
  <div className='LinkColmn mt-3'>
 <Link className='Link'>- Alerts</Link>
 <Link className='Link'>- Badges</Link>
 <Link className='Link'>- Buttons</Link>
 <Link className='Link'>- Colors</Link>
 <Link className='Link'>- Cards</Link>
 <Link className='Link'>- Carousel</Link>
 <Link className='Link'>- Dropdown</Link>
 <Link className='Link'>- Grid</Link>
 <Link className='Link'>- Images</Link>
 <Link className='Link'>- Tabs</Link>
 <Link className='Link'>- Modals</Link>
 <Link className='Link'>- Offcanvas</Link>
 <Link className='Link'>- Placeholders</Link>
 <Link className='Link'>- Notification</Link>
 <Link className='Link'>- Media object</Link>
 <Link className='Link'>- Embed Video</Link>
 <Link className='Link'>- Typography</Link>
 <Link className='Link'>- Lists</Link>
 <Link className='Link'>- Links</Link>
 <Link className='Link'>- General</Link>
 <Link className='Link'>- Ribbons</Link>
 <Link className='Link'>- Utilities</Link>
  </div>
  </div>
  </div>
    
  {/* ADVANCE UI */}
<div className='HoverEffectBAdvanceUi'>
  <i className="fa-brands fa-uikit"></i>
  <div id='AdvanceeUiHoverDiv'> 
 <p className='d-flex justify-content-between align-content-center gap-2'>Advance ui<span>▼</span></p>
<div className='LinkColmn mt-3'>
<Link className='Link'>- Sweet Alerts</Link>
<Link className='Link'>- Nestable List</Link>
<Link className='Link'>- Scroll bar</Link>
<Link className='Link'>- Animation</Link>
<Link className='Link'>- Tour</Link>
<Link className='Link'>- Swiper Slider</Link>
<Link className='Link'>- Ratings</Link>
<Link className='Link'>- Highlights</Link>
<Link className='Link'>- Scrollspy</Link>
<Link className='Link'>- Scrollspy</Link>
</div>
</div>
</div>

{/* CHARTS */}
<div className='HoverEffectCharts'>
<i className="fa-solid fa-chart-area"></i>
<div id='HoverEffectChartsUiHoverDiv'> 
<p className='d-flex justify-content-between align-content-center gap-2'>Advance ui<span>▼</span></p>
<div className='LinkColmn mt-3'>
<Link className='Link'>- Google</Link>
<Link className='Link'>- Vector</Link>
<Link className='Link'>- Leaflet</Link>
</div>
</div>
</div>


{/* MAPS */}
<div className='HoverEffectMaps'>
<i className="fa-solid fa-location-crosshairs"></i>
<div id='HoverEffectMaps'> 
<p className='d-flex justify-content-between align-content-center gap-2'>Maps<span>▼</span></p>
<div className='LinkColmn mt-3'>
<Link className='Link'>- Apexcharts</Link>
<Link className='Link'>- Chartjs</Link>
<Link className='Link'>- Ecchart</Link>
</div>
</div>
</div>
  

    
   
</div>
</div>
    :
   <div className="col-lg-2" id='SideNavbarCol2'>
   
   {/* BRAND NAME */}
   <div id='BrandName'>
   <h5>VELZON</h5>
   </div>
   
  {/* DROPDOWN STARTS */}
  <div id='DropDownsParent'>
  
  {/* MENUS */}
  <div id='Menus'>
  <p>MENU</p>
  
  <div id='MenuDropDown' className='mt-3'>
  <ul>
  <li className='d-flex align-items-center justify-content-between' data-bs-toggle='collapse' href='#Dashboard'>DashBoard <span>▼</span></li>
  <div className='collapse dashboardCl' id='Dashboard'>
  <Link className='Link' to={'Analytics'}>- Analytics</Link>
  <Link className='Link'>- CRM</Link>
  <Link className='Link'>- Ecommerce</Link>
  <Link className='Link'>- Crypto</Link>
  <Link className='Link'>- Projects</Link>
  <Link className='Link'>- NFT</Link>
  <Link className='Link' to={'Job'}>- Job</Link>
  <Link className='Link'>- Blog</Link>
  </div>
  </ul>

  <ul>
  <li className='d-flex align-items-center justify-content-between' data-bs-toggle='collapse' href='#Apps' >Apps <span>▼</span></li>
 <div className='collapse AppC1' id='Apps'>
  <Link className='Link'>- Calender</Link>
  <Link className='Link'>- Chat</Link>
  <Link className='Link'>- Email</Link>
  <Link className='Link'>- Ecommerce</Link>
  <Link className='Link'>- Projects</Link>
  <Link className='Link'>- Tasks</Link>
  <Link className='Link'>- CRM</Link>
  <Link className='Link'>- Crypto</Link>
  <Link className='Link'>- Invoices</Link>
  <Link className='Link'>- Invoices</Link>
  <Link className='Link'>- NFT Marketplace</Link>
  <Link className='Link'>- File Manager</Link>
  <Link className='Link'>- To Do</Link>
  <Link className='Link'>- Jobs</Link>
  <Link className='Link'>- API Key</Link>
  </div>
  </ul>

  <ul>
  <li className='d-flex align-content-center justify-content-between' data-bs-toggle='collapse' href='#Layout'>Layouts <span>▼</span></li>
  <div className='collapse LayoutC1' id='Layout'>
 
  </div>
  </ul>

  </div>
  </div>

  {/* PAGES */}
  <div id='Pages'>
  <div>
  <p>PAGES</p>
  </div>
  <div id='PagesDropDown' className='mt-3'>
  <ul>
  <li className='d-flex justify-content-between align-content-center' data-bs-toggle='collapse' href='#Autentication'>Autentication <span>▼</span></li>
  <div className='collapse AutenticationC1' id='Autentication'>
  <Link className='Link'><span>-</span> Sign In</Link>
  <Link className='Link'>- Sign Up</Link>
  <Link className='Link'>- Password Reset</Link>
  <Link className='Link'>- Password Create</Link>
  <Link className='Link'>- Lockscreen</Link>
  <Link className='Link'>- Log Out</Link>
  {/* <Link className='Link'>- Success Message</Link> */}

  <Link className='Link'>- Errors</Link>
  </div>
  </ul>

  <ul>
  <li className='d-flex justify-content-between align-content-center' data-bs-toggle='collapse' href='#PagesDp'>Pages <span>▼</span></li>

  <div className='collapse PagesC1' id='PagesDp'>
  <Link className='Link'>Starter</Link>
  <Link className='Link'>Profile</Link>
  <Link className='Link' to={'Team'}>Team</Link>
  <Link className='Link' to={'Faqs'}>FAQs</Link>
  <Link className='Link'>Pricing</Link>
  <Link className='Link'>Gallery</Link>
  <Link className='Link'>Maintaince</Link>
  <Link className='Link'>Coming Soon</Link>
  <Link className='Link'>Site Map</Link>
  <Link className='Link'>Search Result</Link>
  <Link className='Link'>Privacy Policy</Link>
  <Link className='Link'>Blogs</Link>
  </div>
  </ul>

  <ul>
  <li className='d-flex justify-content-between align-content-center' data-bs-toggle='collapse' href='#Landing'>Landing <span>▼</span></li>
  <div className='collapse LandingC1' id='Landing'>
  <Link className='Link'>- One Page</Link>
  <Link className='Link'>- NFT Landing</Link>
  <Link className='Link'>- Job</Link>
  </div>
  </ul>

 

  </div>

  </div>

  {/* COMPONENTS */}
  <div id='Componentss'>
  <div>
  <p>COMPONENTS</p>
  </div>
  <div id='ComponentDropDown' className='mt-3'>
  <ul><li className='d-flex justify-content-between align-content-center' data-bs-toggle='collapse' href='#Component'>Base UI <span>▼</span></li>

 <div className='collapse ComponentC1' id='Component'>
 <Link className='Link'>- Alerts</Link>
 <Link className='Link'>- Badges</Link>
 <Link className='Link'>- Buttons</Link>
 <Link className='Link'>- Colors</Link>
 <Link className='Link'>- Cards</Link>
 <Link className='Link'>- Carousel</Link>
 <Link className='Link'>- Dropdown</Link>
 <Link className='Link'>- Grid</Link>
 <Link className='Link'>- Images</Link>
 <Link className='Link'>- Tabs</Link>
 <Link className='Link'>- Modals</Link>
 <Link className='Link'>- Offcanvas</Link>
 <Link className='Link'>- Placeholders</Link>
 <Link className='Link'>- Notification</Link>
 <Link className='Link'>- Media object</Link>
 <Link className='Link'>- Embed Video</Link>
 <Link className='Link'>- Typography</Link>
 <Link className='Link'>- Lists</Link>
 <Link className='Link'>- Links</Link>
 <Link className='Link'>- General</Link>
 <Link className='Link'>- Ribbons</Link>
 <Link className='Link'>- Utilities</Link>
 </div>
 </ul>

 <ul>
 <li className='d-flex justify-content-between align-content-center' data-bs-toggle='collapse' href='#AdvancUI'>Advance UI <span>▼</span></li>

<div id='AdvancUI' className='collapse AdvanceUIC1'>
<Link className='Link'>- Sweet Alerts</Link>
<Link className='Link'>- Nestable List</Link>
<Link className='Link'>- Scroll bar</Link>
<Link className='Link'>- Animation</Link>
<Link className='Link'>- Tour</Link>
<Link className='Link'>- Swiper Slider</Link>
<Link className='Link'>- Ratings</Link>
<Link className='Link'>- Highlights</Link>
<Link className='Link'>- Scrollspy</Link>
<Link className='Link'>- Scrollspy</Link>
</div>
</ul>

<ul>
<li className='d-flex justify-content-between align-content-center' data-bs-toggle='collapse' href='Widgets'>Widgets</li>
</ul>

<ul>
<li className='d-flex justify-content-between align-content-center' data-bs-toggle='collapse' href='#Forms'>Forms <span>▼</span></li>
<div className='collapse FormsC1' id='Forms'>
<Link className='Link'>- Basic Elements</Link>
<Link className='Link'>- Form Select</Link>
<Link className='Link'>- CheckBoxes</Link>
<Link className='Link'>- Radios</Link>
<Link className='Link'>- Pickers</Link>
<Link className='Link'>- Input Marks</Link>
<Link className='Link'>- Advanced</Link>
<Link className='Link'>- Range Slider</Link>
<Link className='Link'>- Validation</Link>
<Link className='Link'>- Wizard</Link>
<Link className='Link'>- Editors</Link>
<Link className='Link'>- File Uploads</Link>
<Link className='Link'>- Form Layouts</Link>
<Link className='Link'>- Select2</Link>
</div>
</ul>

<ul>
<li className='d-flex justify-content-between align-content-center' data-bs-toggle='collapse' href='#Tabless'>Tables<span>▼</span></li>
<div className='collapse TableC1' id='Tabless'>
<Link className='Link'>Basic Tables</Link>
<Link className='Link'>- Grid js</Link>
<Link className='Link'>- List js</Link>
<Link className='Link'>- Databases</Link>
</div>
</ul>

<ul>
<li className='d-flex justify-content-between align-content-center' data-bs-toggle='collapse' href='#Chartss'>Charts <span>▼</span></li>
<div className='collapse ChartC1' id='Chartss'>
<Link className='Link'>- Apexcharts</Link>
<Link className='Link'>- Chartjs</Link>
<Link className='Link'>- Ecchart</Link>
</div>
</ul>

<ul>
<li className='d-flex justify-content-between align-content-center' data-bs-toggle='collapse' href='#Icons'>Icons <span>▼</span></li>
<div className='collapse IconsC1' id='Icons'>
<Link className='Link d-flex justify-content-between'>Remix <span className='Version'>v4.3</span></Link>
<Link className='Link d-flex justify-content-between'>Boxicons <span className='Version'>v2.1.4</span></Link>
<Link className='Link'>- Material Design</Link>
<Link className='Link'>- Link Awesome</Link>
<Link className='Link'>- Line Awesome</Link>
<Link className='Link d-flex justify-content-between'>Feather <span className='Version'>v4.29.2</span></Link>
<Link className='Link'>Crypto SVG</Link>
</div>
</ul>

<ul>
<li className='d-flex justify-content-between align-content-center' data-bs-toggle='collapse' href='#Maps'>Maps <span>▼</span></li>
<div className='collapse MapsC1' id='Maps'>
<Link className='Link'>- Google</Link>
<Link className='Link'>- Vector</Link>
<Link className='Link'>- Leaflet</Link>
</div>
</ul>

</div>
  </div>
  
  </div>
  </div>
  }
  </>
  )
}

export default Sidebar