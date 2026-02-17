import React from 'react'
import { Link } from 'react-router-dom'
import UpgradeImg1 from '../assets/Images/Upgradeimg1.png'

import { BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer,  PieChart, Pie, Cell, } from 'recharts';
import Worldmap from '../assets/Images/Worldmap.avif'

import Refferalimg from '../assets/Images/Refferalimg.png'



function Analytics() {

  let RechartsDatas=[
  { country: "India", 
    sessions: 1010 
  },
  { country: "USA",   
    sessions: 1640 
  },
  { country: "China", 
    sessions: 490 
  },
  { country: "Indonesia", 
    sessions: 1255 

  },
  { country: "Russia", 
    sessions: 1050 

  },
  { country: "Bangladesh", 
    sessions: 689 

  },
  { country: "Canada", 
    sessions: 800 

  },
  { country: "Brazil", 
    sessions: 420 

  },
  { country: "Vietnam", 
    sessions: 1085 

  },
  { country: "UK", 
    sessions: 589 

  },

]
const colors = [
  "#5B5FEF",
  "#5B5FEF",
  "#39B3E6",
  "#39B3E6",
  "#F47C5C",
  "#5B5FEF",
  "#5B5FEF",
  "#F7C948",
  "#5B5FEF",
  "#5B5FEF",
];
 
let PieChartDatas=[
   { name: "Desktop Users", value: 78560 },
  { name: "Mobile Users", value: 105200 },
  { name: "Tablet Users", value: 42890 },
]
let PiechartColors=[
  "#5B5FEF", "#F7C948", "#39B3E6"
]

  return (
    <>
    <div className='TeamBraedCum'>
    <h6 className='my-auto'>ANALYTICS</h6>
    <div className='breadcrumb Breadcmcontent' id='Breadcmcontent'>
    <p className='my-auto breadcrumb-item ' style={{color:"black"}}>Dashboard</p>
    <p className='my-auto breadcrumb-item' style={{color:"blue"}}>Analytics</p>
    </div>
    </div>

    <div className=''>
    
    <div id='FreeTrailGrandParent' className='mt-4'>
    <div id='FreeTrail'>
    <p>Your Free Trail Expired in 17 Days</p>
    <Link id='UpgradeNow'>Upgrade</Link>
    </div>
    
    <div id='FreePlan'>
    <div className='d-flex flex-column gap-2 justify-content-end' id='lll'>
    <h6>Upgrade Your Plan From a <b>Free trail,</b> to 'Premeium plan'</h6>
    <button className='btn btn-success  align-self-start'>Upgrade Account!</button>
    </div>
    <div>
    <img src={UpgradeImg1} style={{height:"145px"}} />
    </div>
    </div>
    </div>
    
    <div id='Analysis' className='my-3'>
    
    {/* ROW 1 */}
    <div className="d-flex justify-content-between">
    <div className="" id='AnalysisCol1'>
    <div>
    <p>Users</p>
    </div>
    <div className='mt-4'>
    <h3 className=''>28.06K</h3>
    <p><span className='percentage mt-1'>16.24% <i class="fa-solid fa-arrow-up"></i></span> vs Previous month</p>
    </div>
    <div id='UserAnalysis'>
    <i class="fa-solid fa-user"></i>
    </div>
    </div>
    
    <div id='AnalysisCol2'>
    <div>
    <p style={{color:"black"}}>Sessions</p>
    </div>
    <div className='mt-4'>
    <h3>97.66K</h3>
    <p style={{color:"black"}}><span className='Session'><i class="fa-solid fa-arrow-down"></i> 3.96%</span> vs. Previous month </p>
    </div>
    <div id='SessionAnalysisIcon'>
    <i class="fa-solid fa-chart-area"></i>
    </div>
    </div>
    </div>
    {/* ROW 2 */}
    <div id='DashboardRow2' className='d-flex justify-content-between mt-4'>
    <div id='Row2Col1'>
    <div>
    <p style={{color:"black"}}>Avg. Visit Duration</p>
    </div>
    <div className='mt-4'>
    <h3>3m 40sec</h3>
    <p style={{color:"black"}}><span className='Session'><i class="fa-solid fa-arrow-down"></i> 0.24%</span> vs. Previous month </p>
    </div>
    <div id='VisitTime'>
     <i class="fa-regular fa-clock"></i>
    </div>
    </div>
    <div id='RowCol2'>
    <div>
    <p style={{color:"black"}}>Bounce Rate</p>
    </div>
    <div className='mt-4'>
    <h3 style={{color:"black"}}>33.48%</h3>
    <p style={{color:"black"}}><span className='percentage mt-1'>7.05% <i class="fa-solid fa-arrow-up"></i></span> vs Previous month</p>
    </div>
    <div id='BounceRate'>
    <i class="ri-external-link-line"></i>
    </div>
    </div>
    </div>
    </div>

    <div id='GraphCharts' className=''>
    <div className='' id='RowGraphCharts'>
    
    <div className="" id='Chart1'>
    <div id='LiveUsers1div'>
    <h6>Live Users by Country</h6>
    <p>Export Report</p>
    </div>
    <div className='BorderBottom'></div>
    <div>
    <img src={Worldmap} style={{height:"100%",width:"100%"}}/>
    </div>
    <div>
    <table className='table table-light' id='Table'>
    <thead>
    <tr>
    <th>Duration (Sec)</th>
    <th>Sessions</th>
    <th>Viwers</th>
    </tr>
    </thead>
    <tbody>
    <tr>
    <td>0-30</td>
    <td>2,250</td>
    <td>4,250</td>
    </tr>
    <tr>
    <td>31-36</td>
    <td>2,500</td>
    <td>3,350</td>
    </tr>
    <tr>
    <td>40-50</td>
    <td>1,500</td>
    <td>2,450</td>
    </tr>
    </tbody>
    </table>
    </div>
    </div>
   
     
    <div className="py-2" id='Chart2'>
    
    <div className='p-2' id='SessionByCounties'>
    <div>
    <h6 className='my-auto'>Session by Countries</h6>
    </div>
    <div style={{display:"flex",gap:"10px"}} id='Million'>
    <p style={{color:"black"}}>ALL</p>
    <p style={{color:"black"}}>1M</p>
    <p style={{color:"black"}}>6M</p>
    </div>
   </div>

    <ResponsiveContainer width="100%" height={430}>
    <BarChart
      data={RechartsDatas}
      layout="vertical"
      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
    >
      <XAxis type="number" />
      <YAxis type="category" dataKey="country" />
      <Tooltip />

      <Bar
        dataKey="sessions"
        radius={[0, 10, 10, 0]}
        shape={(props) => {
          const { x, y, width, height, index } = props;
          return (
            <rect
              x={x}
              y={y}
              width={width}
              height={height}
              fill={colors[index]}
              rx={10}
            />
          );
        }}
      />
    </BarChart>
  </ResponsiveContainer>
    </div>
    </div>
    </div>

    
    <div id='PieChartParent' className='mt-3'>
    <div className='PiechartColmns'>
    <div id='UserByDevicesDiv1'>
    <h6>User by Devices</h6>
    </div>
    <div className='BorderBottom'></div>
    <div id='Piechart' style={{height:"300px",width:"100%"}}>
    <ResponsiveContainer>
        <PieChart>
          <Pie
            data={PieChartDatas}
            cx="50%"
            cy="50%"
            innerRadius={80} 
            outerRadius={120}
            paddingAngle={3}
            dataKey="value"
          >
            {PieChartDatas.map((entry, index) => (
              <Cell key={index} fill={PiechartColors[index]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
    <div>
    <table className='table'>
    <tbody>
    <tr>
    <td className='Tdata'>
    <div className='Desktop'></div>
    </td>
    <td>Desktop Users</td>
    <td>78.65K</td>
    <td className='DesktopPercentage'>2.08%  <i class="fa-solid fa-arrow-up"></i></td>
    </tr>
    <tr>
    <td className=''>
    <div className='Mobile'></div>
    </td>
    <td>Mobile Users</td>
    <td>28.65K </td>
    <td className='MobilePercentage'>3.08% <i class="fa-solid fa-arrow-down"></i></td>
    </tr>
    <tr>
    <td className=''>
    <div className='Tablet'></div>
    </td>
    <td>Tablet Users</td>
    <td>18.65K</td>
    <td className='TabletPercentage'>1.08% <i class="fa-solid fa-arrow-down"></i></td>
    </tr>
    </tbody>
    </table>
    </div>
    </div>
    <div className='PiechartColmns'>
    <div id='Referrals1'>
    <h6>Top Referrals Pages</h6>
    <p>Export Reports</p>
    </div>
    <div className='BorderBottom'></div>
    <div id='TotalRefferal'>
    <div id='RNumbers'>
    <h5>725,800</h5>
    <p style={{color:"black",fontSize:"small"}}><span className='percentage'>15.72% <i class="fa-solid fa-arrow-up"></i></span> vs. <br /> previous month</p>
    </div>
    <div>
    <img src={Refferalimg} alt="" />
    </div>
    </div>
   <div id='ReffColors'>
   <div className='progress'>
  <div className="progress-bar bg-info" role='progressbar' style={{width:"35%"}} aria-valuenow="15"></div>
  <div className="progress-bar bg-success" role='progressbar' style={{width:"25%"}}></div>
  <div className="progress-bar bg-danger" role='progressbar' style={{width:"17%"}}></div>
  <div className="progress-bar bg-dark" role='progressbar' style={{width:"20%"}}></div>
  <div className="progress-bar bg-primary" role='progressbar' style={{width:"10%"}}></div>
   </div>
   </div>
   <div id='ReffColPercentGrandParent' className='mt-4'>
   <table className='table'>
   <tbody>
   <tr>
   <td><div className='Refcol1 bg-info'></div></td>
   <td>www.google.com</td>
   <td>24.5%</td>
   </tr>
   <tr>
   <td><div className='Refcol1 bg-success'></div></td>
   <td>www.youtube.com</td>
   <td>22.5%</td>
   </tr>
   <tr>
   <td><div className='Refcol1 bg-danger'></div></td>
   <td>www.meta.com</td>
   <td>18.3%</td>
   </tr>
   <tr>
   <td><div className='Refcol1 bg-dark'></div></td>
   <td>www.medium.com</td>
   <td>24.5%</td>
   </tr>
   <tr>
   <td><div className='Refcol1 bg-primary'></div></td>
   <td>Other</td>
   <td>7%</td>
   </tr>
   </tbody>
   </table>
   </div>
   <div className='d-flex justify-content-center align-content-center'>
   <Link style={{color:"black"}}>ShowAll</Link>
   </div>
   </div>
    
   <div className='PiechartColmns'>
   <div className='' id='TotalPages'>
   <h6>Total Pages</h6>
   </div>
   <div className='BorderBottom'></div>
   <div>
   <table className='table'>
   <thead>
   <tr>
   <th>Active Pages</th>
   <th>Active</th>
   <th>Users</th>
   </tr>
   </thead>
   <tbody>
   <tr>
   <td className='RouteAnal'>/Dashboard/Analytics-25788</td>
   <td>99</td>
   <td>25.3%</td>
   </tr>
   <tr>
   <td className='RouteAnal'>/Dashboard/Crm-254588</td>
   <td>86</td>
   <td>22.7%</td>
   </tr>
   <tr>
   <td className='RouteAnal'>/Dashboard/Ecommerce-215458</td>
   <td>64</td>
   <td>18.7%</td>
   </tr>
   <tr>
  <td className='RouteAnal'>/Pages/Team-115458</td>
   <td>54</td>
   <td>11.7%</td>
   </tr>
    <tr>
   <td className='RouteAnal'>/Pages/Faqs-123458</td>
   <td>44</td>
   <td>10.7%</td>
   </tr>
  <tr>
  <td className='RouteAnal'>/Dashboard/Crypto-111458</td>
   <td>40</td>
   <td>9.7%</td>
   </tr>
   <tr>
  <td className='RouteAnal'>/Dashboard/Blog-133458</td>
   <td>20</td>
   <td>3.7%</td>
   </tr>
   <tr>
  <td className='RouteAnal'>/Dashboard/NFT-123458</td>
   <td>15</td>
   <td>2.7%</td>
   </tr>
   <tr>
  <td className='RouteAnal'>/Dashboard/Projects-143458</td>
   <td>40</td>
   <td>5.7%</td>
   </tr>
   </tbody>
  </table>
   </div>
   </div>
    </div>

    
    </div>
    </>
  )
}

export default Analytics