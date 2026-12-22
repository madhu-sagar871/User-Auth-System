import React from 'react'
 import "./hero_section.css"
  import digital from "../assets/digital_notes.jpg";
  

  const Hero_section = ({ setShowLogin }) => {
     

     return (
       <div className="hero_section">
         <div className="hero_text"> 
          <h1 className='hero_heading'>Organize Your Notes Easily</h1>
           <p className="text"> Save, manage and access your notes anytime and anywhere with our smart notes application. </p> 
           <button className="start_btn" onClick={() => setShowLogin(true)}>Get Started</button>
            </div> <div class="hero_image"> 
              <img src={digital} alt="digital notes"/>
               </div>
                </div> 
                )
               } 
               export default Hero_section
              