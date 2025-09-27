import React from "react";


export default function Banner() {
  return (
    <div className="container my-5 text-center" >
      <div className="row align-items-center">
        
        {/* Video Column */}
        <div className="col-md-6 mb-4 mb-md-0">
            <div className="ratio ratio-16x9">
            <iframe  
              src="https://www.youtube.com/embed/R8TNcTqL4kk"
              title="Brand Video"
              loading="lazy"
              allowFullScreen   
            ></iframe>
          </div>
        </div>   

        <div className="col-md-6 text-white text-center text-md-start">
          <h2 className="fw-bold mb-3">
            Skyrocket Your Brand with Proven Tactics  
          </h2>  
          <p className="lead text-white  mb-4">
            Data-driven marketing strategies designed to grow your audience and maximize ROI.
          </p>
          <button className="btn btn-primary btn-lg">
            Schedule Your Free Strategy Call 
          </button>
        </div>       

        {/* Paragraph Column */}

      </div>
    </div>
  );
}

