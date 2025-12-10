import React from "react";
import './Intro.css';
function Intro() {
  return (
    <section id="intro" className="py-5">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <h2 className="section-heading fw-bold">We've what you need!</h2>
            <div className="divider mx-auto my-4"></div>
            <p className="intro-text lead">
              A comprehensive and aesthetic Indian Text to Sign Language toolkit. 
              A minimalist yet informative interface with powerful features 
              designed to empower your ISL communication. 
              <br className="d-md-block d-none" />
              Dive in and transform how you connect with the world!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Intro;