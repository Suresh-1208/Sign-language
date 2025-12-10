// import React from "react";
// import { Link } from "react-router-dom";
// import imgConvert from "../../Assets/convert.png";
// import imgLearnSign from "../../Assets/learn-sign.jpg";
// //import imgVideos from "../../Assets/videos.png";

// function Services() {
//   return (
//     <section id="services">
//       <div className="container">
//         <div className="row mt-5">
//           <div
//             className="col-md-12 d-flex justify-content-center align-items-center"
//             style={{ flexDirection: "column" }}
//           >
//             <div className="h2 section-heading">Our Services</div>
//             <div className="col-lg-4 divider my-2" />
//             <div className="text-center normal-text">
//               A comprehensive and aesthetic Indian Sign Language toolkit. A
//               minimalist yet informative interface. Wide range of features
//               containing different functionalities that are necessary to work
//               with ISL. What else do you need anyway! We have everything wrapped
//               up here! <br /> Dive into our diverse services and let us know
//               about your experience!
//             </div>
//           </div>
//         </div>
//         <div className="card-deck">
//           <div className="row">
//             <div className="col-lg-4 mt-5">
//               <div className="card col-lg-12 h-100 d-flex flex-column justify-content-between card-background">
//                 <img className="card-img-top" src={imgConvert} alt="Convert Clipart" />
//                 <div className="card-body">
//                   <h5 className="card-title">Convert</h5>
//                   <p className="card-text">
//                     Want to convert audio or text into Indian Sign Language?
//                     Then, you are in the right place! Provide your audio by
//                     speaking into your mic or type the text that you want to
//                     convert into ISL and within a few clicks watch the magic
//                     happen!
//                   </p>
//                 </div>
//                 <div className="card-footer p-0 m-0" style={{ border: "none" }}>
//                   <Link
//                     to="/sign-kit/convert"
//                     className="btn btn-info w-100 p-3"
//                     style={{ fontSize: "large" }}
//                   >
//                     EXPLORE NOW!
//                   </Link>
//                 </div>
//               </div>
//             </div>
//             <div className="col-lg-4 mt-5">
//               <div className="card col-lg-12 h-100 d-flex flex-column justify-content-between card-background">
//                 <img className="card-img-top" src={imgLearnSign} alt="Learn Sign Clipart" />
//                 <hr className="m-0"></hr>
//                 <div className="card-body">
//                   <h5 className="card-title">Learn Sign</h5>
//                   <p className="card-text">
//                     Curious about Indian Sign Language? Then, learn ISL from us!
//                     Select a sign from the list, watch it as many times as you
//                     want and learn ISL. Learning something is always a good
//                     thing, you know!
//                   </p>
//                 </div>
//                 <div className="card-footer p-0 m-0" style={{ border: "none" }}>
//                   <Link
//                     to="/sign-kit/learn-sign"
//                     className="btn btn-info w-100 p-3"
//                     style={{ fontSize: "large" }}
//                   >
//                     EXPLORE NOW!
//                   </Link>
//                 </div>
//               </div>
//             </div>
//             {/* <div className="col-lg-4 mt-5">
//               <div className="card col-lg-12 h-100 d-flex flex-column justify-content-between card-background">
//                 <img className="card-img-top" src={imgVideos} alt="Videos Clipart" />
//                 <div className="card-body">
//                   <h5 className="card-title">Videos</h5>
//                   <p className="card-text">
//                     Interested in creating wonderful videos using Indian Sign
//                     Language? Upload your transcript as a text file, type your
//                     text in the provided area or speak through your mic and the
//                     system will automatically create a video using ISL for your
//                     content! Share your vidoes with the entire community!
//                   </p>
//                 </div>
//                 <div className="card-footer p-0 m-0" style={{ border: "none" }}>
//                   <Link
//                     to="/sign-kit/all-videos"
//                     className="btn btn-info w-100 p-3"
//                     style={{ fontSize: "large" }}
//                   >
//                     EXPLORE NOW!
//                   </Link>
//                 </div>
//               </div>
//             </div> */}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Services;

import React from "react";
import { Link } from "react-router-dom";
import imgConvert from "../../Assets/convert.png";
import imgLearnSign from "../../Assets/learn-sign.jpg";
import './Services.css';
function Services() {
  return (
    <section id="services" className="py-5 bg-light">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center mb-5">
            <h2 className="section-heading fw-bold text-primary">Our Services</h2>
            <div className="divider mx-auto my-3"></div>
            <p className="lead text-muted px-3">
              A comprehensive and aesthetic Indian Sign Language. 
              A minimalist yet informative interface with essential features 
              to work seamlessly with ISL. Dive into our services and 
              transform your communication experience!
            </p>
          </div>
        </div>

        <div className="row g-4">
          {/* Convert Card */}
          <div className="col-lg-6">
            <div className="service-card h-100 d-flex flex-column border-0 shadow-sm rounded-4 overflow-hidden">
              <div className="service-header bg-gradient-primary p-4">
                <img 
                  src={imgConvert} 
                  alt="Convert to ISL" 
                  className="img-fluid rounded-3"
                />
              </div>
              <div className="card-body p-4 flex-grow-1 d-flex flex-column">
                <h5 className="card-title fw-bold text-dark mb-3">Convert</h5>
                <p className="card-text text-muted flex-grow-1">
                  Convert audio or text into Indian Sign Language instantly! 
                  Speak into your mic or type your message, and watch it 
                  transform into expressive ISL animations.
                </p>
              </div>
              <div className="card-footer bg-white p-3">
                <Link
                  to="/sign-kit/convert"
                  className="btn btn-primary w-100 py-2 fw-semibold rounded-pill"
                >
                  EXPLORE NOW
                </Link>
              </div>
            </div>
          </div>

          {/* Learn Sign Card */}
          <div className="col-lg-6">
            <div className="service-card h-100 d-flex flex-column border-0 shadow-sm rounded-4 overflow-hidden">
              <div className="service-header bg-gradient-secondary p-4">
                <img 
                  src={imgLearnSign} 
                  alt="Learn Indian Sign Language" 
                  className="img-fluid rounded-3"
                />
              </div>
              <div className="card-body p-4 flex-grow-1 d-flex flex-column">
                <h5 className="card-title fw-bold text-dark mb-3">Learn Sign</h5>
                <p className="card-text text-muted flex-grow-1">
                  Master Indian Sign Language at your own pace! Browse our 
                  library of signs, replay demonstrations as needed, and 
                  build your ISL vocabulary with confidence.
                </p>
              </div>
              <div className="card-footer bg-white p-3">
                <Link
                  to="/sign-kit/learn-sign"
                  className="btn btn-secondary w-100 py-2 fw-semibold rounded-pill"
                >
                  EXPLORE NOW
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;