   



import React from "react";
import { FaFacebookF, FaYoutube, FaTwitter, FaInstagram, FaLinkedinIn, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import trendLogo from '../Images/trendLogo.avif';
import './Footer.css'; 

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4">

      <div className="container d-flex flex-column flex-md-row justify-content-between">
          <hr style={{ borderTop: "2px solid #fff" }} />


        
        <div className="d-flex align-items-center mb-3 mb-md-0">
  <img 
    src={trendLogo}  
    alt="Global Trend Logo" 
    style={{ width: "80px", height: "auto", marginRight: "10px" }} 
  />
  <div>
    <h5 className="fw-bold mb-0">Global Trend</h5>
    <p className="mb-0">Lead The Change</p>
  </div>
</div>

        <div className="d-flex flex-column ms-md-5 mb-3">
          <div className="d-flex flex-wrap justify-content-center justify-content-md-start fw-bold mb-2">
            <a href="/privacy" className="text-light me-3 mb-2">Privacy Notice</a>
            <a href="/cookie-policy" className="text-light me-3 mb-2">Cookie Policy</a>
            <a href="/accessibility" className="text-light me-3 mb-2">Accessibility</a>
            <a href="/disclaimer" className="text-light me-3 mb-2">Disclaimer</a>
            <a href="/security" className="text-light me-3 mb-2">Security Policy</a>
            <a href="/california" className="text-light me-3 mb-2">California Notice</a>
      
          </div>
          <div className="d-flex flex-wrap justify-content-center justify-content-md-start fw-bold mb-2"> 
            <a href="/customize-cookies" className="text-light me-3 mb-2">Customize Cookies</a>   
          </div>
        </div>

        {/* Contact Info */}
        

        {/* Social Media */}
        <div className="d-flex justify-content-center mt-3 mt-md-0">
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-light me-3 fs-5"><FaFacebookF /></a>
          <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="text-light me-3 fs-5"><FaYoutube /></a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-light me-3 fs-5"><FaTwitter /></a>
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="text-light me-3 fs-5"><FaInstagram /></a>
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="text-light me-3 fs-5"><FaLinkedinIn /></a> 

           <a href="" target="_blank" rel="noopener noreferrer" className="text-light me-3 fs-5">< FaMapMarkerAlt/></a>
          <a href="info@globaltrend.co.in" target="_blank" rel="noopener noreferrer" className="text-light me-3 fs-5"><FaEnvelope /></a>
        </div>

      </div>

      {/* Copyright */}
      <p className="mt-3 text-center mb-0">&copy; 2025 Global Trend</p>
    </footer>
  );
};

export default Footer;
