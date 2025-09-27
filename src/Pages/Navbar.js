import React from 'react';
import trendLogo from '../Images/trendLogo.avif';  
import Banner from './Banner' ; 
import Contact from './Contact';
import Footer from './Footer';
import ServiceSection from './ServiceSection'

export default function Navbar() {   
  return (
         
    <div style={{ backgroundColor: '#000000'}}>     
      <nav className="navbar navbar-expand-lg  " >
  <div className="container-fluid">            
    <a className="navbar-brand d-flex align-items-center" href="#">                 
     <img src={trendLogo} alt="Global Trend Logo" height="50" />            
      <div>                   
         <div style={{ color:'white',fontWeight: 'bold', fontSize: '1.2rem' }}>Global Trend</div>    
         <div style={{ fontSize: '0.8rem', color: 'gray' }}>Lead The Change</div>         
      </div>    
  </a>    
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span> 
    </button>         

    <div className="collapse navbar-collapse  d-flex align-items-center" id="navbarNav">
      <ul className="navbar-nav mx-auto"> 
        <li className="nav-item  ">     
          <a className="nav-link active"  style={{ color: 'white' }} aria-current="page" href="#">Home</a>
        </li>
        <li className="nav-item ">  
          <a className="nav-link"style={{ color: 'white' }} href="#">Our Service</a>
        </li>  
        <li className="nav-item ">  
          <a className="nav-link" style={{ color: 'white' }} href="#">Testimonials</a>
        </li>
         <li className="nav-item ">  
          <a className="nav-link "  style={{ color: 'white' }} aria-disabled="true">Our Blogs</a> 
        </li>
        <li className="nav-item" >  
          <a className="nav-link "  style={{ color: 'white' }} aria-disabled="true">About Us</a> 
        </li>  
         <li className="nav-item ">  
          <a className="nav-link "style={{ color: 'white' }} aria-disabled="true">Contact Us</a> 
        </li>   
      </ul>
    </div>  
  </div>
</nav>  


<Banner/>
<ServiceSection/>


<Contact/>
<Footer/>

 

    </div> 
     
  )
}
