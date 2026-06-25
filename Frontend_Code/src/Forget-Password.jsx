import React from 'react'
import './Forget-Password.css';
import {useState} from 'react';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {useNavigate } from 'react-router-dom';


const ForgetPassword = () => {

  const navigate = useNavigate();
  const [email , setEmail] = useState("");

  const notify = async () => {
  try {
    const response = await fetch(
      "http://localhost:8080/send-reset-otp",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
        }),
      }
    );

    if (response.ok) {
      toast("Password reset OTP sent successfully.");

      setTimeout(() => {
        navigate("/VerificationCode");
      }, 2000);
    }
  } catch (error) {
    console.log(error);
  }
};

  return (
    <>
      <div className='container2'>
        <h2>Forgot Password</h2>
        <p className='emailsuggestion'>Enter your email address and we will send you a code in your email to reset your password</p>

        <div className='input'>
          <input type='email' placeholder='enter your email'value = {email} onChange ={(e) =>setEmail(e.target.value)} required />
           <button className='Continue' onClick={notify}>
            Continue
          </button>
          
          <Link to='/'>Back to log in</Link>
        </div>

      </div>
      <ToastContainer />
    </>
  )
}

export default ForgetPassword