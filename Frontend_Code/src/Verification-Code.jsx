import React from 'react'
import "./Verification-Code.css";

const VerificationCode = () => {
  return (
    <div className='container3'>
       <h2>Enter Verification Code</h2>
       <p>we have sent a code to your email id</p>
       <div className='code-box'>
        <input 
        className='code'  
         type="text"
  inputmode="numeric"
  pattern="[0-9]"
  maxlength="1" 
  onInput={(e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, "");
  }}
  />
       <input
        className='code'
          type="text"
  inputmode="numeric"
  pattern="[0-9]"
  maxlength="1"
   onInput={(e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, "");
  }}
  />
       <input 
       className='code'
         type="text"
  inputmode="numeric"
  pattern="[0-9]"
  maxlength="1"
   onInput={(e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, "");
  }}
  />
       <input 
       className='code'
         type="text"
  inputmode="numeric"
  pattern="[0-9]"
  maxlength="1"
  onInput={(e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, "");
  }}
  />
       </div>
      
      <div className='footer'>
       <p>Did't get a code ?Click to Resent</p>
       <button className='verify-button'>verify</button>
       </div>
    </div>
  )
}

export default VerificationCode
