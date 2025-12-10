import React from "react";
import './Masthead.css';
function Masthead() {
  return (
    <div className="masthead-container d-flex justify-content-center align-items-center">
      <div className="text-center px-3">
        <h1 className="masthead-title text-white fw-bold mb-4">
          Empower Communication with Indian Sign Language
        </h1>
        <div className="masthead-divider mx-auto mb-4"></div>
        <p className="masthead-subtitle text-white-75 lead mb-5">
          Transform text and speech into expressive ISL animations.  
          Learn signs, create content, and connect inclusively—  
          all in one intuitive, beautifully designed platform.
        </p>
        <a
          className="btn btn-masthead px-5 py-3 fw-bold fs-5 rounded-pill shadow"
          href="#intro"
        >
          Start Exploring <i className="fas fa-arrow-right ms-2"></i>
        </a>
      </div>
    </div>
  );
}

export default Masthead;