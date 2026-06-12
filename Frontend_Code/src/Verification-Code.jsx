import React from 'react'
import "./Verification-Code.css";
import { Link } from 'react-router-dom';
import  { useState } from 'react';

const VerificationCode = () => {

  const [otp, setOtp] = useState(["", "", "", ""]);

 const handleVerify = async () => {
  const enteredOtp = otp.join("");

  console.log("Entered OTP:", enteredOtp);

  const response = await fetch("http://localhost:8080/verify-otp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      otp: enteredOtp,
    }),
  });

  const result = await response.text();
  console.log(result);
};

  return (
    <div className='container3'>
       <h2>Enter Verification Code</h2>
       <p>we have sent a code to your email id</p>
       <div className='code-box'>

        <input 
        className='code'  
         type="text"
         maxLength="1"
  inputMode="numeric"
   value={otp[0]}
  onChange={(e) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    const newOtp = [...otp];
    newOtp[0] = value;
    setOtp(newOtp);
  }}
  />
       <input
        className='code'
          type="text"
          maxLength="1"
  inputMode="numeric"
   value={otp[1]}
  onChange={(e) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    const newOtp = [...otp];
    newOtp[0] = value;
    setOtp(newOtp);
  }}
  />
       <input 
       className='code'
         type="text"
         maxLength="1"
  inputMode="numeric"
   value={otp[2]}
  onChange={(e) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    const newOtp = [...otp];
    newOtp[0] = value;
    setOtp(newOtp);
  }}
  />
       <input 
       className='code'
         type="text"
         maxLength="1"
  inputMode="numeric"
   value={otp[3]}
  onChange={(e) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    const newOtp = [...otp];
    newOtp[0] = value;
    setOtp(newOtp);
  }}
  />
       </div>
      
      <div className='footer'>
       <p>Did't get a code ? <span className="resend">
    Click to Resend
  </span></p>
       <button className='verify-button'   onClick={handleVerify}>verify</button>
       </div>
    </div>
  )
}

export default VerificationCode

